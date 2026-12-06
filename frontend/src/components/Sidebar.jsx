import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FilePlus2,
  FolderKanban,
  Clock,
  Settings,
  LogOut,
  X,
} from 'lucide-react';
import Logo from './Logo';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Sidebar({ mobileOpen, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/create', label: 'Create New Brief', icon: FilePlus2 },
    { to: '/projects', label: 'My Projects', icon: FolderKanban },
    { to: '/projects?sort=recent', label: 'Recent Briefs', icon: Clock },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  const handleLogout = async () => {
    await logout();
    toast.info('You have been logged out.');
    navigate('/login', { replace: true });
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-ivory-100 border-r border-ivory-300 w-64">
      <div className="h-16 px-5 flex items-center justify-between border-b border-ivory-300/80">
        <NavLink to="/dashboard" onClick={onClose}>
          <Logo size="sm" />
        </NavLink>
        <button
          type="button"
          onClick={onClose}
          className="lg:hidden p-1.5 rounded-md text-charcoal-700 hover:bg-ivory-200"
          aria-label="Close sidebar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isRecent = item.label === 'Recent Briefs';
          return (
            <NavLink
              key={item.label}
              to={item.to}
              onClick={onClose}
              end={item.to === '/projects'}
              className={({ isActive }) => {
                const active = isActive && !isRecent;
                return `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'bg-charcoal-900 text-ivory-50 shadow-soft'
                    : 'text-charcoal-700 hover:bg-ivory-200/80 hover:text-charcoal-900'
                }`;
              }}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-ivory-300/80 space-y-3">
        {user && (
          <div className="px-2">
            <p className="text-xs text-charcoal-700/70">Signed in as</p>
            <p className="text-sm font-medium text-charcoal-900 truncate">
              {user.username || user.name || 'briefready_demo'}
            </p>
          </div>
        )}
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-charcoal-700 hover:text-status-redText hover:bg-status-redBg/60 transition-colors"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="no-print hidden lg:block shrink-0">{sidebarContent}</aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-charcoal-900/30 backdrop-blur-[1px]"
            onClick={onClose}
          />
          <div className="relative z-10">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
