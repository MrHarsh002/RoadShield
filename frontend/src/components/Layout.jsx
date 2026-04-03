import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Home, Map, Activity, ShieldAlert } from 'lucide-react';
import clsx from 'clsx';

const Layout = () => {
  const navItems = [
    { to: '/', icon: Home, label: 'Dashboard' },
    { to: '/map', icon: Map, label: 'Hotspot Map' },
    { to: '/predict', icon: Activity, label: 'Risk Prediction' },
  ];

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-900 text-slate-100 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-800/50 backdrop-blur-md border-r border-slate-700/50 flex flex-col transition-all duration-300">
        <div className="p-6 flex items-center gap-3 border-b border-slate-700/50">
          <div className="bg-blue-600 p-2 rounded-lg shadow-lg shadow-blue-500/20">
            <ShieldAlert size={24} className="text-white" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            RoadShield
          </h1>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group',
                  isActive
                    ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                )
              }
            >
              <item.icon
                size={20}
                className={clsx('transition-colors group-hover:text-current')}
              />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-700/50 text-xs text-slate-500 text-center">
          &copy; 2026 RoadShield AI
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Top bar (optional, kept minimal for aesthetic) */}
        <header className="h-16 bg-slate-800/30 backdrop-blur-sm border-b border-slate-700/50 flex items-center justify-between px-8 absolute top-0 w-full z-10">
          <div className="text-sm font-medium text-slate-400">
            Live Accident Monitoring System
          </div>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-400 to-blue-500"></div>
          </div>
        </header>

        {/* Scrollable outlet area */}
        <div className="flex-1 pt-16 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto h-full">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;
