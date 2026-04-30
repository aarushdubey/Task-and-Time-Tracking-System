import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, LayoutDashboard, CheckSquare, Activity, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Landing = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-brand selection:text-white">
      {/* Subtle Grid Background for a professional tech feel */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMTUsIDIzLCA0MiwgMC4wNSkiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
      </div>

      {/* Navigation */}
      <nav className="container mx-auto px-6 py-6 flex justify-between items-center relative z-10">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition">
          <Clock className="w-6 h-6 text-brand" />
          <span className="text-xl font-bold tracking-tight text-slate-900">
            TaskTrackPro
          </span>
        </Link>
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <Link 
              to="/dashboard" 
              className="px-5 py-2 rounded-lg font-medium bg-brand text-white hover:bg-brand/90 transition text-sm shadow-sm"
            >
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link 
                to="/login" 
                className="px-4 py-2 rounded-lg font-medium text-slate-600 hover:text-slate-900 transition text-sm"
              >
                Log in
              </Link>
              <Link 
                to="/register" 
                className="px-5 py-2 rounded-lg font-medium bg-slate-900 text-white hover:bg-slate-800 transition text-sm shadow-sm"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <main className="container mx-auto px-6 pt-24 pb-32 relative z-10 flex flex-col items-center text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 border border-brand/20 text-brand font-medium text-xs mb-8">
            <span className="flex h-2 w-2 rounded-full bg-brand"></span>
            TaskTrackPro 2.0 is now live
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6 text-slate-900">
            Intelligent time tracking <br />
            <span className="text-slate-500">for modern teams.</span>
          </h1>
          <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            A clean, efficient workspace designed to help you focus on what matters. Seamlessly manage tasks, track every minute accurately, and generate insights without the clutter.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to={isAuthenticated ? "/dashboard" : "/register"}
              className="px-6 py-3 rounded-xl font-medium bg-brand text-white hover:bg-brand/90 transition shadow-sm flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Start tracking for free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a 
              href="#features"
              className="px-6 py-3 rounded-xl font-medium bg-white text-slate-700 hover:bg-slate-50 transition border border-slate-200 shadow-sm w-full sm:w-auto text-center"
            >
              View features
            </a>
          </div>
        </motion.div>

        {/* Professional Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mt-20 w-full max-w-5xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Mockup Header */}
          <div className="h-14 border-b border-slate-100 bg-white flex items-center px-6 gap-6">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-slate-200"></div>
              <div className="w-3 h-3 rounded-full bg-slate-200"></div>
              <div className="w-3 h-3 rounded-full bg-slate-200"></div>
            </div>
            <div className="flex gap-6 text-sm font-medium text-slate-400">
              <span className="text-brand flex items-center gap-2"><LayoutDashboard className="w-4 h-4" /> Dashboard</span>
              <span className="flex items-center gap-2"><CheckSquare className="w-4 h-4" /> Tasks</span>
            </div>
          </div>
          
          {/* Mockup Body */}
          <div className="p-8 bg-slate-50/50 flex flex-col gap-6 text-left">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">My Workspace</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { title: "Total Tasks", value: "12", icon: LayoutDashboard, color: "text-brand", bg: "bg-brand/10" },
                { title: "Completed", value: "8", icon: CheckSquare, color: "text-emerald-600", bg: "bg-emerald-100" },
                { title: "In Progress", value: "3", icon: Activity, color: "text-amber-600", bg: "bg-amber-100" },
                { title: "Time Tracked", value: "24h 15m", icon: Clock, color: "text-purple-600", bg: "bg-purple-100" }
              ].map((stat, i) => (
                <div key={i} className="bg-white p-5 rounded-xl border border-slate-200 flex items-center gap-4 shadow-sm">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.bg} ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">{stat.title}</p>
                    <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Active Tasks</h3>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between p-4 rounded-lg border border-slate-100 bg-slate-50">
                  <div>
                    <p className="font-semibold text-slate-900">Q3 Marketing Site Redesign</p>
                    <p className="text-sm text-slate-500">Update landing page components</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-semibold">In Progress</span>
                    <div className="flex items-center gap-2 text-emerald-600 font-medium text-sm">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                      2h 15m
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-6 py-24 border-t border-slate-100 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-4">Everything you need to stay productive</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">TaskTrackPro provides a comprehensive suite of tools designed specifically to keep your projects moving forward and your team aligned.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 bg-brand/10 text-brand rounded-xl flex items-center justify-center mb-6">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Live Time Tracking</h3>
            <p className="text-slate-600">Start and stop timers with a single click. Keep accurate records of exactly how long tasks take without leaving your workflow.</p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
              <LayoutDashboard className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Rich Dashboards</h3>
            <p className="text-slate-600">Get a bird's-eye view of your entire workspace. Visualize time spent, task statuses, and productivity metrics instantly.</p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mb-6">
              <CheckSquare className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Task Management</h3>
            <p className="text-slate-600">Organize your work with priorities and statuses. Never lose track of pending tasks and seamlessly mark them as completed.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-12 relative z-10">
        <div className="container mx-auto px-6 text-center text-slate-500 text-sm">
          <div className="flex justify-center items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-brand" />
            <span className="text-lg font-bold text-slate-900 tracking-tight">TaskTrackPro</span>
          </div>
          <p>&copy; {new Date().getFullYear()} TaskTrackPro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
