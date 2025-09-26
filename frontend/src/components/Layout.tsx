import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

// Simple icon components using emojis
const HomeIcon = ({ className }: { className?: string }) => (
  <span className={className}>🏠</span>
);
const ChartBarIcon = ({ className }: { className?: string }) => (
  <span className={className}>📊</span>
);
const ClipboardListIcon = ({ className }: { className?: string }) => (
  <span className={className}>📋</span>
);
const FlagIcon = ({ className }: { className?: string }) => (
  <span className={className}>🚩</span>
);
const UserIcon = ({ className }: { className?: string }) => (
  <span className={className}>👤</span>
);
const SparklesIcon = ({ className }: { className?: string }) => (
  <span className={className}>✨</span>
);
const SunIcon = ({ className }: { className?: string }) => (
  <span className={className}>☀️</span>
);
const MoonIcon = ({ className }: { className?: string }) => (
  <span className={className}>🌙</span>
);
const LogoutIcon = ({ className }: { className?: string }) => (
  <span className={className}>🚪</span>
);

const Layout: React.FC = () => {
  const location = useLocation();
  const { user, logout, darkMode, toggleDarkMode } = useAuthStore();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: HomeIcon },
    { name: 'Workouts', href: '/workouts', icon: ChartBarIcon },
    { name: 'Nutrition', href: '/nutrition', icon: ClipboardListIcon },
    { name: 'Goals', href: '/goals', icon: FlagIcon },
    { name: 'AI Assistant', href: '/ai-assistant', icon: SparklesIcon },
    { name: 'Profile', href: '/profile', icon: UserIcon },
  ];

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <div className="w-64 bg-white dark:bg-gray-800 shadow-lg">
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="px-6 py-4 border-b dark:border-gray-700">
            <h1 className="text-2xl font-bold text-primary-600 dark:text-primary-400">
              FitTracker
            </h1>
          </div>

          {/* User Info */}
          <div className="px-6 py-4 border-b dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">Welcome back,</p>
            <p className="font-semibold text-gray-900 dark:text-white">
              {user?.firstName} {user?.lastName}
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive(item.href)
                      ? 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300'
                      : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Bottom Actions */}
          <div className="px-4 py-4 border-t dark:border-gray-700">
            <button
              onClick={toggleDarkMode}
              className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 mb-2"
            >
              {darkMode ? (
                <>
                  <SunIcon className="w-5 h-5 mr-3" />
                  Light Mode
                </>
              ) : (
                <>
                  <MoonIcon className="w-5 h-5 mr-3" />
                  Dark Mode
                </>
              )}
            </button>
            <button
              onClick={logout}
              className="flex items-center w-full px-3 py-2 text-sm font-medium text-red-600 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <LogoutIcon className="w-5 h-5 mr-3" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;