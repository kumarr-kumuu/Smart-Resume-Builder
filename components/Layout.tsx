
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  User, 
  LogOut, 
  Menu, 
  X, 
  PlusCircle,
  Moon,
  Sun,
  Sparkles,
  Zap,
  ShieldCheck
} from 'lucide-react';
import { useAuth, useTheme } from '../App';
import ChatBot from './ChatBot';
import ConnectivityBanner from './ConnectivityBanner';

interface LayoutProps {
  children: React.ReactNode;
}

// Fixed missing default export and completed the truncated component definition
const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'MY RESUMES', path: '/dashboard', icon: LayoutDashboard },
    { label: 'TEMPLATES', path: '/templates', icon: FileText },
    { label: 'Settings', path: '/profile', icon: User },
  ];

  return (
    <div className="min-h-screen bg-brand-black flex flex-col md:flex-row transition-all duration-700 selection:bg-brand-red selection:text-white">
      {/* Mobile Top Bar */}
      <div className="md:hidden bg-brand-surface border-b border-white/5 p-4 flex justify-between items-center sticky top-0 z-[100] glass">
        <div className="flex items-center gap-3">
           <div className="bg-brand-red text-white p-2 rounded-lg shadow-lg shadow-brand-red/20">
              <Zap size={20} fill="currentColor" />
            </div>
            <span className="font-heading font-black text-sm uppercase tracking-tighter">SMART RESUME</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-white">
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-[110] w-72 bg-brand-black border-r border-white/5 transform transition-transform duration-500 ease-in-out
        md:relative md:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="h-full flex flex-col p-6">
          <div className="hidden md:flex items-center gap-4 mb-12 px-2">
            <div className="bg-brand-red text-white p-2.5 rounded-xl shadow-xl shadow-brand-red/20">
              <Zap size={24} fill="currentColor" />
            </div>
            <span className="font-heading font-black text-lg uppercase tracking-tighter text-white">SMART RESUME</span>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all group ${
                    isActive 
                      ? 'bg-brand-red text-white shadow-lg shadow-brand-red/20' 
                      : 'text-gray-500 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon size={20} className={isActive ? 'text-white' : 'group-hover:text-brand-red transition-colors'} />
                  <span className="font-black text-[10px] uppercase tracking-widest">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto space-y-4 pt-6 border-t border-white/5">
             <ConnectivityBanner />
             
             <button
              onClick={toggleTheme}
              className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-gray-500 hover:text-white hover:bg-white/5 transition-all"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              <span className="font-black text-[10px] uppercase tracking-widest">
                {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              </span>
            </button>

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-gray-500 hover:text-brand-red hover:bg-brand-red/5 transition-all"
            >
              <LogOut size={20} />
              <span className="font-black text-[10px] uppercase tracking-widest">Logout</span>
            </button>

            {user && (
              <div className="flex items-center gap-4 px-2 py-4">
                <img 
                  src={user.avatar || 'https://picsum.photos/100/100'} 
                  alt="Avatar" 
                  className="w-10 h-10 rounded-xl object-cover ring-2 ring-white/5" 
                />
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-black text-white truncate uppercase tracking-tight">{user.name}</span>
                  <span className="text-[8px] font-bold text-gray-500 uppercase tracking-widest">{user.plan} Account</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 h-screen overflow-y-auto relative no-scrollbar">
        {children}
        <ChatBot />
      </main>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[105] md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default Layout;
