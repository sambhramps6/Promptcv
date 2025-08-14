import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

interface User {
    id: number;
    email: string;
    is_admin: boolean;
    is_premium: boolean;
}

function Header() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState<User | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        // Check if user is logged in
        checkAuthStatus();

        // Listen for auth changes (login/logout)
        const handleAuthChange = () => {
            // Small delay to ensure state has been updated
            setTimeout(() => {
                checkAuthStatus();
            }, 200);
        };

        // Listen for custom auth events
        window.addEventListener('auth-change', handleAuthChange);

        // Listen for focus events to refresh auth state when user returns to tab
        window.addEventListener('focus', handleAuthChange);

        return () => {
            window.removeEventListener('auth-change', handleAuthChange);
            window.removeEventListener('focus', handleAuthChange);
        };
    }, []);

    const checkAuthStatus = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/auth/me`, {
                credentials: 'include'
            });
            if (response.ok) {
                const userData = await response.json();
                setUser(userData);
                setIsLoggedIn(true);
            } else {
                setUser(null);
                setIsLoggedIn(false);
            }
        } catch (error) {
            console.log('Not logged in');
            setUser(null);
            setIsLoggedIn(false);
        }
    };

    const handleLogout = async () => {
        try {
            // Get user email before logout to clear their specific progress
            const userEmail = user?.email || localStorage.getItem('userEmail');

            await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/auth/logout`, {
                method: 'POST',
                credentials: 'include'
            });

            // Clear user-specific localStorage data
            if (userEmail) {
                localStorage.removeItem(`resumeProgress_${userEmail}`);
            }
            localStorage.removeItem('userEmail'); // Clear stored user email

            setIsLoggedIn(false);
            setUser(null);

            console.log('Header: Dispatching auth-change event');
            // Dispatch custom event to notify other components about auth change
            window.dispatchEvent(new CustomEvent('auth-change'));

            navigate('/');
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-900/95 via-purple-900/95 to-slate-900/95 backdrop-blur-lg border-b border-white/10 shadow-2xl">
            {/* Subtle animated background elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl"></div>
                <div className="absolute top-0 right-1/4 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl"></div>
            </div>

            <div className="container mx-auto px-4 py-4 flex justify-between items-center relative z-10">
                <Link to="/" className="flex items-center space-x-3 group">
                    <div className="relative">
                        {/* AI-Powered PromptCV Logo */}
                        <div className="w-12 h-12 relative group-hover:scale-110 transition-transform duration-300">
                            <svg
                                viewBox="0 0 48 48"
                                className="w-full h-full"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                {/* Background Circle */}
                                <circle
                                    cx="24"
                                    cy="24"
                                    r="22"
                                    fill="url(#logoGradient)"
                                    className="drop-shadow-lg"
                                />

                                {/* Document/Resume Symbol */}
                                <rect
                                    x="13"
                                    y="11"
                                    width="22"
                                    height="26"
                                    rx="2"
                                    fill="white"
                                    className="opacity-90"
                                />

                                {/* Document Lines */}
                                <line x1="16" y1="16" x2="32" y2="16" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" />
                                <line x1="16" y1="20" x2="28" y2="20" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" />
                                <line x1="16" y1="24" x2="30" y2="24" stroke="#8b5cf6" strokeWidth="1.5" strokeLinecap="round" />
                                <line x1="16" y1="28" x2="26" y2="28" stroke="#06b6d4" strokeWidth="1.5" strokeLinecap="round" />

                                {/* AI Neural Network Nodes */}
                                <circle cx="10" cy="14" r="2" fill="#3b82f6" className="opacity-80 animate-pulse" />
                                <circle cx="8" cy="22" r="1.5" fill="#8b5cf6" className="opacity-70 animate-pulse" />
                                <circle cx="12" cy="30" r="1.5" fill="#06b6d4" className="opacity-80 animate-pulse" />

                                <circle cx="38" cy="16" r="2" fill="#3b82f6" className="opacity-80 animate-pulse" />
                                <circle cx="40" cy="26" r="1.5" fill="#8b5cf6" className="opacity-70 animate-pulse" />
                                <circle cx="36" cy="34" r="1.5" fill="#06b6d4" className="opacity-80 animate-pulse" />

                                {/* AI Connection Lines */}
                                <path
                                    d="M10 14 L13 16 M8 22 L13 20 M12 30 L16 28"
                                    stroke="url(#connectionGradient)"
                                    strokeWidth="1"
                                    fill="none"
                                    className="opacity-60"
                                />
                                <path
                                    d="M38 16 L35 18 M40 26 L35 24 M36 34 L32 30"
                                    stroke="url(#connectionGradient)"
                                    strokeWidth="1"
                                    fill="none"
                                    className="opacity-60"
                                />

                                {/* AI Brain/Processor Symbol in Corner */}
                                <rect
                                    x="26"
                                    y="30"
                                    width="8"
                                    height="6"
                                    rx="1"
                                    fill="url(#aiGradient)"
                                    className="opacity-90"
                                />
                                <circle cx="28" cy="32" r="0.5" fill="white" />
                                <circle cx="30" cy="32" r="0.5" fill="white" />
                                <circle cx="32" cy="32" r="0.5" fill="white" />
                                <circle cx="29" cy="34" r="0.5" fill="white" />
                                <circle cx="31" cy="34" r="0.5" fill="white" />

                                {/* Gradients */}
                                <defs>
                                    <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#3b82f6" />
                                        <stop offset="50%" stopColor="#8b5cf6" />
                                        <stop offset="100%" stopColor="#06b6d4" />
                                    </linearGradient>
                                    <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.4" />
                                    </linearGradient>
                                    <linearGradient id="aiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#f59e0b" />
                                        <stop offset="100%" stopColor="#ef4444" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </div>
                        <div className="absolute inset-0 bg-blue-400/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <span className="text-2xl font-bold">
                        <span className="text-white">Prompt</span>
                        <span className="text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text">CV</span>
                    </span>
                </Link>

                <nav className="hidden md:flex space-x-8">
                    <Link
                        to="/"
                        className="text-gray-300 hover:text-blue-400 transition-all duration-300 font-medium hover:scale-105 relative group"
                    >
                        Home
                        <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-blue-400 to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                    </Link>
                    <Link
                        to="/builder"
                        className="text-gray-300 hover:text-blue-400 transition-all duration-300 font-medium hover:scale-105 relative group"
                    >
                        Builder
                        <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-blue-400 to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                    </Link>
                    <Link
                        to="/ai-features"
                        className="text-gray-300 hover:text-blue-400 transition-all duration-300 font-medium hover:scale-105 relative group flex items-center"
                    >
                        <span className="mr-2 text-lg">🚀</span>
                        AI Features
                        <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                    </Link>
                    <Link
                        to="/pricing"
                        className="text-gray-300 hover:text-blue-400 transition-all duration-300 font-medium hover:scale-105 relative group"
                    >
                        Pricing
                        <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-blue-400 to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                    </Link>
                    {isLoggedIn && user?.is_admin && (
                        <Link
                            to="/dashboard"
                            className="text-gray-300 hover:text-purple-400 transition-all duration-300 font-medium hover:scale-105 relative group"
                        >
                            Dashboard
                            <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                        </Link>
                    )}
                </nav>

                <div className="flex items-center space-x-4">
                    {isLoggedIn ? (
                        <div className="flex items-center space-x-4">
                            <span className="text-gray-300 text-sm">Hello, {user?.email}</span>
                            {user?.is_premium && (
                                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-lg animate-pulse">
                                    ✨ Premium
                                </span>
                            )}
                            <button
                                onClick={handleLogout}
                                className="text-gray-300 hover:text-red-400 transition-all duration-300 font-medium hover:scale-105 px-3 py-1 rounded-lg hover:bg-red-400/10"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center space-x-4">
                            <Link
                                to="/login"
                                className="text-gray-300 hover:text-blue-400 transition-all duration-300 font-medium hover:scale-105 px-4 py-2 rounded-lg hover:bg-blue-400/10 backdrop-blur-sm"
                            >
                                Sign In
                            </Link>
                            <Link
                                to="/register"
                                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-blue-500/25 transform hover:scale-105"
                            >
                                Sign Up
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}

export default Header;