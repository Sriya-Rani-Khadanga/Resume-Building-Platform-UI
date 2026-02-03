import React, { useEffect, useState } from 'react';
import { supabase } from '../utils/supabase/client';

export default function AuthCallback() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const finalize = async () => {
      try {
        // Parse session from URL if present (detectSessionInUrl=true handles this too)
        const { data: { session }, error } = await supabase.auth.getSession();

        if (error) {
          setError(error.message || 'Failed to get session');
          setLoading(false);
          return;
        }

        if (session) {
          // Session exists — redirect to application root
          window.location.href = '/';
        } else {
          // No session — redirect to root so user can try again
          window.location.href = '/';
        }
      } catch (err: any) {
        setError(err?.message || 'An unexpected error occurred');
      } finally {
        setLoading(false);
      }
    };

    finalize();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        {loading ? (
          <p className="text-lg font-medium">Logging you in…</p>
        ) : error ? (
          <div className="p-4 bg-red-100 text-red-700 rounded">{error}</div>
        ) : (
          <p>Redirecting…</p>
        )}
      </div>
    </div>
  );
}
