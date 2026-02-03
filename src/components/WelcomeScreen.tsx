import React from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowRight, FileText, GraduationCap, Building, Target, Users } from 'lucide-react';

interface WelcomeScreenProps {
  onPathSelect: (path: string) => void;
}

export function WelcomeScreen({ onPathSelect }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 to-orange-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-orange-200/20 rounded-full -translate-x-48 -translate-y-48 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-200/20 rounded-full translate-x-48 translate-y-48 blur-3xl"></div>
      
      <div className="relative z-10 min-h-screen flex items-center justify-center px-6 py-12">
        <div className="max-w-7xl mx-auto text-center space-y-12">
          {/* Header */}
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl lg:text-7xl tracking-tight">
              <span className="text-slate-800">Choose Your</span>
              <br />
              <span className="text-emerald-700">Journey.</span>
            </h1>
            
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Select your path to career success. Whether you need a perfect resume or comprehensive placement training, we've got you covered.
            </p>
          </div>

          {/* Path Selection Cards */}
          <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Resume Building Path */}
            <div 
              onClick={() => onPathSelect('resume-building')}
              className="group cursor-pointer bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="space-y-6">
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                  <FileText className="w-10 h-10 text-white" />
                </div>
                
                <div className="space-y-3">
                  <h2 className="text-2xl text-slate-800">Resume Building</h2>
                  <p className="text-slate-600 leading-relaxed">
                    Create professional, ATS-friendly resumes with AI-powered suggestions and multiple templates.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2 text-slate-600">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span>AI Resume Builder</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span>ATS Optimization</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span>Multiple Templates</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span>Instant Download</span>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white py-4 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 group-hover:shadow-lg">
                  <span className="text-lg">Build My Resume</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Placement Training Path */}
            <div 
              onClick={() => onPathSelect('placement-training')}
              className="group cursor-pointer bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="space-y-6">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-10 h-10 text-white" />
                </div>
                
                <div className="space-y-3">
                  <h2 className="text-2xl text-slate-800">Placement Training</h2>
                  <p className="text-slate-600 leading-relaxed">
                    Complete campus placement management with internships, interviews, and career guidance.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2 text-slate-600">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>Internship Portal</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>Interview Scheduler</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>Career Analytics</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>Skills Management</span>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-4 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 group-hover:shadow-lg">
                  <span className="text-lg">Start Training</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-white/50">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Target className="w-6 h-6 text-emerald-700" />
              </div>
              <div className="text-2xl text-slate-800 mb-1">10,000+</div>
              <div className="text-sm text-slate-600">Resumes Created</div>
            </div>
            
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-white/50">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Building className="w-6 h-6 text-blue-700" />
              </div>
              <div className="text-2xl text-slate-800 mb-1">500+</div>
              <div className="text-sm text-slate-600">Partner Companies</div>
            </div>
            
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-white/50">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Users className="w-6 h-6 text-purple-700" />
              </div>
              <div className="text-2xl text-slate-800 mb-1">95%</div>
              <div className="text-sm text-slate-600">Success Rate</div>
            </div>
          </div>

          <p className="text-sm text-slate-500">
            Join thousands of students building successful careers with our comprehensive platform
          </p>
        </div>
      </div>
    </div>
  );
}