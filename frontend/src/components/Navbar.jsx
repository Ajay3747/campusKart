import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Upload, Users, User, Home as HomeIcon, LogOut, Menu, X, Settings } from 'lucide-react';
import logo from '../assets/logo.svg';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);
  const avatarRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e) => {
      if (avatarRef.current && !avatarRef.current.contains(e.target)) {
        setAvatarOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('userData');
    navigate('/');
  };

  const navItems = [
    { name: 'Home', path: '/home', icon: <HomeIcon size={20} /> },
    { name: 'Dealing', path: '/dealing', icon: <ShoppingBag size={20} /> },
    { name: 'Listing', path: '/selling', icon: <Upload size={20} /> },
    { name: 'Community', path: '/community', icon: <Users size={20} /> },
    { name: 'Profile', path: '/profile', icon: <User size={20} /> },
  ];

  const userData = (() => {
    try {
      return JSON.parse(localStorage.getItem('userData')) || null;
    } catch (e) {
      return null;
    }
  })();

  const avatarInitials = userData?.username ? userData.username.split(' ').map(n => n[0]).slice(0,2).join('').toUpperCase() : 'U';

  return (
    <nav className={`w-full top-0 z-50 transition-all duration-300 ${isScrolled ? 'fixed bg-gray-950/70 backdrop-blur-md shadow-lg' : 'relative bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Left: Logo (minimal) */}
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2">
              <img src={logo} alt="kemp" className="w-9 h-9 rounded-full object-cover" />
              <div className="hidden md:block">
                <span className="text-white text-base font-medium">kemp</span>
              </div>
            </Link>
          </div>

          {/* Center: Simple text nav (desktop) */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-3 py-1 rounded transition text-sm font-medium ${active ? 'text-yellow-400' : 'text-gray-200 hover:text-yellow-400'}`}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-3">
            {/* Mobile menu button */}
            <button className="md:hidden p-2 text-gray-300 hover:text-white" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Avatar / user area */}
            <div className="relative" ref={avatarRef}>
              <button
                onClick={() => setAvatarOpen((s) => !s)}
                className="flex items-center gap-2 px-3 py-1 rounded-md bg-white/5 hover:bg-white/10 transition"
              >
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm font-semibold text-white">{avatarInitials}</div>
                <div className="hidden sm:flex flex-col items-start">
                  <span className="text-xs text-white/80">{userData?.username || 'Guest'}</span>
                </div>
              </button>

              {avatarOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-700 rounded-md shadow-lg overflow-hidden z-50">
                  <Link to="/profile" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-800 text-white">
                    <User size={16} /> <span>Profile</span>
                  </Link>
                  <Link to="/settings" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-800 text-white">
                    <Settings size={16} /> <span>Settings</span>
                  </Link>
                  <button onClick={handleLogout} className="w-full text-left flex items-center gap-2 px-4 py-2 hover:bg-gray-800 text-white">
                    <LogOut size={16} /> <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        {mobileOpen && (
          <div className="md:hidden bg-gray-900 border-t border-gray-800">
            <div className="flex flex-col px-4 py-3 gap-2">
              {navItems.map((item) => (
                <Link key={item.name} to={item.path} className="px-3 py-2 rounded-md text-white hover:bg-gray-800">{item.name}</Link>
              ))}
              <Link to="/profile" className="px-3 py-2 rounded-md text-white hover:bg-gray-800">Profile</Link>
              <button onClick={handleLogout} className="text-left px-3 py-2 rounded-md text-white hover:bg-gray-800">Logout</button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}