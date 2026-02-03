import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

// Validate required environment variables at startup
const SUPABASE_URL = Deno.env.get('SUPABASE_URL');
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('Missing required environment variables: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
  // Exit early so the server doesn't start in a broken state.
  Deno.exit(1);
}

// Middleware
app.use('*', cors({
  // Allow any origin (safe for APIs that don't use cookies). If you need cookies, change to specific origin and set credentials: true.
  origin: '*',
  // Only allow the headers the frontend will send.
  allowHeaders: ['Authorization', 'Content-Type', 'Accept'],
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
}));
app.use('*', logger(console.log));

// Initialize server (admin) Supabase client using the service role key.
// This client must only be used on the server and NEVER exposed to the browser.
const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false }
});

// Helper function to verify user authentication
async function verifyUser(authHeader: string | null) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }

  const token = authHeader.split(' ')[1];

  // Use the server-side admin client to validate the access token and return the user.
  // This keeps verification on the server and avoids exposing sensitive keys.
  try {
    const { data, error } = await supabaseAdmin.auth.getUser(token);
    if (error || !data?.user) return null;
    return data.user;
  } catch (err) {
    console.error('verifyUser error', err);
    return null;
  }
}

// Simple preflight responder for OPTIONS
app.options('*', (c) => c.text('ok', 204));

// Routes
app.get('/make-server-562ce7da/health', (c) => {
  return c.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// User registration
app.post('/make-server-562ce7da/auth/signup', async (c) => {
  try {
    const { email, password, name } = await c.req.json();

    if (!email || !password || !name) {
      return c.json({ error: 'Email, password, and name are required' }, 400);
    }

    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.log('Signup error:', error);
      return c.json({ error: error.message }, 400);
    }

    // Create user profile in KV store (only if createUser returned a user)
    if (data?.user?.id) {
      await kv.set(`user_profile_${data.user.id}`, {
        user_id: data.user.id,
        name,
        email,
        created_at: new Date().toISOString(),
        supercoins: 0,
        profile_completed: false
      });
    }

    return c.json({ 
      message: 'User created successfully',
      user: data?.user ? { id: data.user.id, email: data.user.email, name } : null
    });
    
  } catch (error) {
    console.log('Signup error:', error);
    return c.json({ error: 'Internal server error during signup' }, 500);
  }
});

// Get user profile
app.get('/make-server-562ce7da/user/profile', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const profile = await kv.get(`user_profile_${user.id}`);
    if (!profile) {
      // Create default profile if doesn't exist
      const defaultProfile = {
        user_id: user.id,
        name: user.user_metadata?.name || user.email,
        email: user.email,
        created_at: new Date().toISOString(),
        supercoins: 0,
        profile_completed: false
      };
      await kv.set(`user_profile_${user.id}`, defaultProfile);
      return c.json(defaultProfile);
    }
    
    return c.json(profile);
    
  } catch (error) {
    console.log('Get profile error:', error);
    return c.json({ error: 'Internal server error while fetching profile' }, 500);
  }
});

// Update user profile
app.put('/make-server-562ce7da/user/profile', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const updates = await c.req.json();
    const currentProfile = await kv.get(`user_profile_${user.id}`) || {};
    
    const updatedProfile = {
      ...currentProfile,
      ...updates,
      user_id: user.id,
      updated_at: new Date().toISOString()
    };
    
    await kv.set(`user_profile_${user.id}`, updatedProfile);
    
    return c.json({ message: 'Profile updated successfully', profile: updatedProfile });
    
  } catch (error) {
    console.log('Update profile error:', error);
    return c.json({ error: 'Internal server error while updating profile' }, 500);
  }
});

// Save career survey responses
app.post('/make-server-562ce7da/survey/submit', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const { responses, analysis } = await c.req.json();
    
    if (!responses || !analysis) {
      return c.json({ error: 'Survey responses and analysis are required' }, 400);
    }
    
    // Save survey data
    const surveyData = {
      user_id: user.id,
      responses,
      analysis,
      completed_at: new Date().toISOString()
    };
    
    await kv.set(`survey_${user.id}`, surveyData);
    
    // Award supercoins for completing survey
    const profile = await kv.get(`user_profile_${user.id}`) || {};
    const updatedProfile = {
      ...profile,
      supercoins: (profile.supercoins || 0) + 100,
      survey_completed: true
    };
    await kv.set(`user_profile_${user.id}`, updatedProfile);
    
    return c.json({ 
      message: 'Survey saved successfully',
      supercoins_earned: 100,
      analysis 
    });
    
  } catch (error) {
    console.log('Survey submission error:', error);
    return c.json({ error: 'Internal server error while saving survey' }, 500);
  }
});

// Get user's survey results
app.get('/make-server-562ce7da/survey/results', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const surveyData = await kv.get(`survey_${user.id}`);
    
    if (!surveyData) {
      return c.json({ error: 'No survey data found' }, 404);
    }
    
    return c.json(surveyData);
    
  } catch (error) {
    console.log('Get survey results error:', error);
    return c.json({ error: 'Internal server error while fetching survey results' }, 500);
  }
});

// Save resume data
app.post('/make-server-562ce7da/resume/save', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const resumeData = await c.req.json();
    
    const resume = {
      user_id: user.id,
      ...resumeData,
      updated_at: new Date().toISOString()
    };
    
    await kv.set(`resume_${user.id}`, resume);
    
    // Award supercoins for completing resume sections
    const profile = await kv.get(`user_profile_${user.id}`) || {};
    const coinsToAward = resumeData.completed_sections ? resumeData.completed_sections * 25 : 0;
    
    if (coinsToAward > 0) {
      const updatedProfile = {
        ...profile,
        supercoins: (profile.supercoins || 0) + coinsToAward
      };
      await kv.set(`user_profile_${user.id}`, updatedProfile);
    }
    
    return c.json({ 
      message: 'Resume saved successfully',
      supercoins_earned: coinsToAward
    });
    
  } catch (error) {
    console.log('Resume save error:', error);
    return c.json({ error: 'Internal server error while saving resume' }, 500);
  }
});

// Get user's resume
app.get('/make-server-562ce7da/resume', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const resume = await kv.get(`resume_${user.id}`);
    
    return c.json(resume || { user_id: user.id, sections: {} });
    
  } catch (error) {
    console.log('Get resume error:', error);
    return c.json({ error: 'Internal server error while fetching resume' }, 500);
  }
});

// Get job matches based on survey
app.get('/make-server-562ce7da/jobs/matches', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const surveyData = await kv.get(`survey_${user.id}`);
    
    // Mock job matches based on survey analysis
    const mockJobs = [
      {
        id: 1,
        title: 'Software Engineer',
        company: 'TechCorp',
        location: 'San Francisco, CA',
        salary: '$120,000 - $160,000',
        match_percentage: 95,
        description: 'Join our engineering team building next-generation web applications.',
        requirements: ['React', 'Node.js', 'TypeScript', 'AWS'],
        type: 'Full-time',
        posted_date: '2024-01-15'
      },
      {
        id: 2,
        title: 'Product Manager',
        company: 'StartupXYZ',
        location: 'Remote',
        salary: '$110,000 - $140,000',
        match_percentage: 88,
        description: 'Lead product strategy and work with cross-functional teams.',
        requirements: ['Product Strategy', 'Analytics', 'Leadership', 'Agile'],
        type: 'Full-time',
        posted_date: '2024-01-20'
      },
      {
        id: 3,
        title: 'UX Designer',
        company: 'DesignStudio',
        location: 'New York, NY',
        salary: '$90,000 - $120,000',
        match_percentage: 82,
        description: 'Create beautiful and functional user experiences.',
        requirements: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
        type: 'Full-time',
        posted_date: '2024-01-18'
      }
    ];
    
    // Filter jobs based on survey data if available
    let matchedJobs = mockJobs;
    if (surveyData?.analysis?.careerMatches) {
      const careerTitles = surveyData.analysis.careerMatches.map(career => career.title.toLowerCase());
      matchedJobs = mockJobs.filter(job => 
        careerTitles.some(title => job.title.toLowerCase().includes(title.split(' ')[0]))
      );
    }
    
    return c.json({ jobs: matchedJobs });
    
  } catch (error) {
    console.log('Get job matches error:', error);
    return c.json({ error: 'Internal server error while fetching job matches' }, 500);
  }
});

// Award supercoins for various actions
app.post('/make-server-562ce7da/supercoins/award', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const { action, amount } = await c.req.json();
    
    if (!action || !amount || amount <= 0) {
      return c.json({ error: 'Valid action and positive amount required' }, 400);
    }
    
    const profile = await kv.get(`user_profile_${user.id}`) || {};
    const updatedProfile = {
      ...profile,
      supercoins: (profile.supercoins || 0) + amount,
      last_coin_award: {
        action,
        amount,
        timestamp: new Date().toISOString()
      }
    };
    
    await kv.set(`user_profile_${user.id}`, updatedProfile);
    
    return c.json({ 
      message: `Awarded ${amount} supercoins for ${action}`,
      total_supercoins: updatedProfile.supercoins
    });
    
  } catch (error) {
    console.log('Award supercoins error:', error);
    return c.json({ error: 'Internal server error while awarding supercoins' }, 500);
  }
});

// Get user activity and progress
app.get('/make-server-562ce7da/user/activity', async (c) => {
  try {
    const user = await verifyUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }
    
    const [profile, survey, resume] = await Promise.all([
      kv.get(`user_profile_${user.id}`),
      kv.get(`survey_${user.id}`),
      kv.get(`resume_${user.id}`)
    ]);
    
    const activity = {
      profile_completion: profile?.profile_completed || false,
      survey_completed: !!survey,
      resume_sections_completed: resume?.completed_sections || 0,
      total_supercoins: profile?.supercoins || 0,
      last_login: new Date().toISOString(),
      progress: {
        profile: profile?.profile_completed ? 100 : 50,
        survey: survey ? 100 : 0,
        resume: Math.min((resume?.completed_sections || 0) * 25, 100)
      }
    };
    
    return c.json(activity);
    
  } catch (error) {
    console.log('Get user activity error:', error);
    return c.json({ error: 'Internal server error while fetching user activity' }, 500);
  }
});

Deno.serve(app.fetch);