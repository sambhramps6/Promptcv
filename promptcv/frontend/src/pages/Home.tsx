import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getProfile } from '../services/auth';
import { testimonialsService, Testimonial } from '../services/testimonials';
import TestimonialForm from '../components/TestimonialForm';

function Home() {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [showTestimonialForm, setShowTestimonialForm] = useState(false);
    const location = useLocation();

    const fetchUser = async () => {
        setLoading(true);
        try {
            // Small delay to ensure any logout/login operations have completed
            await new Promise(resolve => setTimeout(resolve, 100));

            const response = await getProfile();
            console.log('Home: User fetched successfully:', response.data);
            setUser(response.data);
        } catch (error) {
            // User not authenticated
            console.log('Home: User not authenticated:', error);
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const fetchTestimonials = async () => {
        try {
            console.log('Fetching testimonials...');
            const featuredTestimonials = await testimonialsService.getTestimonials(true);
            console.log('Testimonials fetched successfully:', featuredTestimonials);
            setTestimonials(featuredTestimonials);
        } catch (error) {
            console.error('Failed to fetch testimonials:', error);
            // Set default testimonials if API fails
            setTestimonials([
                {
                    id: 1,
                    name: "Sarah Chen",
                    job_title: "Software Engineer",
                    company: "Google",
                    rating: 5,
                    review: "PromptCV's AI suggestions were incredible! I got 5 interview calls within 2 weeks and landed my dream job at Google. The templates are so professional!",
                    achievement: "Hired in 2 weeks",
                    is_featured: true,
                    is_approved: true,
                    created_at: new Date().toISOString()
                },
                {
                    id: 2,
                    name: "Marcus Johnson",
                    job_title: "Product Manager",
                    company: "Meta",
                    rating: 5,
                    review: "The AI optimization feature made my resume stand out. HR managers loved the clean design and keyword optimization. Increased my response rate by 300%!",
                    achievement: "300% more responses",
                    is_featured: true,
                    is_approved: true,
                    created_at: new Date().toISOString()
                },
                {
                    id: 3,
                    name: "Aisha Patel",
                    job_title: "Data Scientist",
                    company: "Microsoft",
                    rating: 5,
                    review: "As a career changer, I was worried about my resume. PromptCV's AI helped me highlight transferable skills perfectly. Now I'm a Data Scientist at Microsoft!",
                    achievement: "Successful career change",
                    is_featured: true,
                    is_approved: true,
                    created_at: new Date().toISOString()
                }
            ]);
        }
    };

    useEffect(() => {
        fetchUser();
        fetchTestimonials(); // Fetch testimonials on page load

        // Listen for auth changes (login/logout)
        const handleAuthChange = () => {
            console.log('Home: Auth change event received');
            // Small delay to ensure state has been updated
            setTimeout(() => {
                fetchUser();
            }, 200);
        };

        // Listen for storage events (when auth state changes in other tabs/components)
        window.addEventListener('storage', handleAuthChange);

        // Listen for custom auth events
        window.addEventListener('auth-change', handleAuthChange);

        // Listen for focus events to refresh auth state when user returns to tab
        window.addEventListener('focus', handleAuthChange);

        return () => {
            window.removeEventListener('storage', handleAuthChange);
            window.removeEventListener('auth-change', handleAuthChange);
            window.removeEventListener('focus', handleAuthChange);
        };
    }, []);

    // Also refresh user data when location changes (navigation)
    useEffect(() => {
        if (location.pathname === '/') {
            fetchUser();
        }
    }, [location.pathname]);
    return (
        <div className="min-h-screen relative overflow-hidden pt-20">
            {/* AI-Themed Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
                {/* Animated Grid Pattern */}
                <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1" />
                            </pattern>
                            <linearGradient id="gridGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 0.3 }} />
                                <stop offset="50%" style={{ stopColor: '#8b5cf6', stopOpacity: 0.2 }} />
                                <stop offset="100%" style={{ stopColor: '#06b6d4', stopOpacity: 0.3 }} />
                            </linearGradient>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid)" stroke="url(#gridGradient)" />
                    </svg>
                </div>

                {/* Floating AI Elements */}
                <div className="absolute inset-0 overflow-hidden">
                    {/* Neural Network Nodes */}
                    <div className="absolute top-20 left-10 w-4 h-4 bg-blue-400 rounded-full animate-pulse opacity-60"></div>
                    <div className="absolute top-40 left-32 w-3 h-3 bg-purple-400 rounded-full animate-pulse opacity-50 animation-delay-1000"></div>
                    <div className="absolute top-60 left-20 w-2 h-2 bg-cyan-400 rounded-full animate-pulse opacity-70 animation-delay-2000"></div>

                    <div className="absolute top-32 right-20 w-5 h-5 bg-indigo-400 rounded-full animate-pulse opacity-50 animation-delay-500"></div>
                    <div className="absolute top-52 right-40 w-3 h-3 bg-blue-300 rounded-full animate-pulse opacity-60 animation-delay-1500"></div>
                    <div className="absolute top-72 right-16 w-4 h-4 bg-purple-300 rounded-full animate-pulse opacity-40 animation-delay-2500"></div>

                    {/* Connecting Lines */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none">
                        <line x1="10%" y1="20%" x2="25%" y2="35%" stroke="url(#lineGradient)" strokeWidth="1" opacity="0.3" className="animate-pulse" />
                        <line x1="25%" y1="35%" x2="15%" y2="55%" stroke="url(#lineGradient)" strokeWidth="1" opacity="0.3" className="animate-pulse" />
                        <line x1="85%" y1="25%" x2="75%" y2="45%" stroke="url(#lineGradient)" strokeWidth="1" opacity="0.3" className="animate-pulse" />
                        <line x1="75%" y1="45%" x2="90%" y2="65%" stroke="url(#lineGradient)" strokeWidth="1" opacity="0.3" className="animate-pulse" />

                        <defs>
                            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 0.8 }} />
                                <stop offset="100%" style={{ stopColor: '#8b5cf6', stopOpacity: 0.4 }} />
                            </linearGradient>
                        </defs>
                    </svg>

                    {/* Floating Geometric Shapes */}
                    <div className="absolute top-1/4 left-1/4 w-20 h-20 border border-blue-400/30 rotate-45 animate-spin-slow opacity-30"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-16 h-16 border border-purple-400/30 rotate-12 animate-float opacity-40"></div>
                    <div className="absolute top-1/2 right-1/6 w-12 h-12 border border-cyan-400/30 rotate-45 animate-spin-slow opacity-50"></div>

                    {/* AI Circuit Patterns */}
                    <div className="absolute bottom-10 left-5 opacity-20">
                        <svg width="100" height="100" viewBox="0 0 100 100" className="text-blue-400">
                            <path d="M20 20 L80 20 L80 50 L50 50 L50 80 L20 80 Z" fill="none" stroke="currentColor" strokeWidth="2" />
                            <circle cx="20" cy="20" r="3" fill="currentColor" className="animate-pulse" />
                            <circle cx="80" cy="20" r="3" fill="currentColor" className="animate-pulse animation-delay-500" />
                            <circle cx="50" cy="50" r="3" fill="currentColor" className="animate-pulse animation-delay-1000" />
                            <circle cx="20" cy="80" r="3" fill="currentColor" className="animate-pulse animation-delay-1500" />
                        </svg>
                    </div>

                    <div className="absolute top-10 right-5 opacity-15">
                        <svg width="120" height="120" viewBox="0 0 120 120" className="text-purple-400">
                            <path d="M30 30 L90 30 L90 60 L60 60 L60 90 L30 90 Z" fill="none" stroke="currentColor" strokeWidth="2" />
                            <path d="M45 45 L75 45 L75 75 L45 75 Z" fill="none" stroke="currentColor" strokeWidth="1" />
                            <circle cx="60" cy="60" r="5" fill="currentColor" className="animate-pulse" />
                        </svg>
                    </div>
                </div>

                {/* Ambient Light Effects */}
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 container mx-auto px-4 py-16">
                {/* Hero Section */}
                <div className="text-center mb-20">
                    <div className="mb-8">
                        {/* Success Statistics Banner */}
                        <div className="inline-flex items-center bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 backdrop-blur-sm border border-emerald-400/30 rounded-full px-6 py-2 mb-6">
                            <span className="text-emerald-300 text-sm font-medium">✨ Trusted by 50,000+ professionals worldwide</span>
                        </div>

                        <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 drop-shadow-2xl leading-tight">
                            Create Your Perfect Resume with
                            <span className="text-gradient bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-pulse"> AI</span>
                        </h1>

                        {/* Animated dots */}
                        <div className="flex justify-center items-center space-x-2 mb-6">
                            <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse animation-delay-500"></div>
                            <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse animation-delay-1000"></div>
                            <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse animation-delay-1500"></div>
                            <div className="w-3 h-3 bg-indigo-400 rounded-full animate-pulse animation-delay-2000"></div>
                        </div>
                    </div>

                    <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-4xl mx-auto drop-shadow-lg leading-relaxed">
                        PromptCV uses <span className="text-blue-400 font-semibold">advanced AI</span> to help you build professional resumes that stand out.
                        Choose from beautiful templates, get AI-powered suggestions, and download in seconds.
                    </p>

                    {/* Key Benefits */}
                    <div className="flex flex-wrap justify-center gap-4 mb-12">
                        <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
                            <span className="text-blue-300 text-sm">⚡ 15-minute creation</span>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
                            <span className="text-purple-300 text-sm">🎯 ATS-optimized</span>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
                            <span className="text-cyan-300 text-sm">🚀 AI-powered</span>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
                            <span className="text-green-300 text-sm">📄 Professional templates</span>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                        <Link
                            to="/builder"
                            className="group bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white px-12 py-5 rounded-2xl font-bold hover:from-blue-700 hover:via-purple-700 hover:to-blue-800 transition-all duration-300 shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 text-lg relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                            <span className="relative flex items-center">
                                🚀 Start Building Resume
                                <svg className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </span>
                        </Link>
                        {!loading && (
                            user ? (
                                user.is_admin ? (
                                    <Link
                                        key="admin-dashboard"
                                        to="/dashboard"
                                        className="group border-2 border-purple-400/80 text-purple-300 px-12 py-5 rounded-2xl font-bold hover:bg-purple-400/20 hover:border-purple-300 transition-all duration-300 backdrop-blur-sm hover:scale-105 text-lg relative overflow-hidden"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/10 to-purple-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                                        <span className="relative flex items-center">
                                            👑 Admin Dashboard
                                            <svg className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                            </svg>
                                        </span>
                                    </Link>
                                ) : (
                                    <Link
                                        key="user-resumes"
                                        to="/builder"
                                        className="group border-2 border-cyan-400/80 text-cyan-300 px-12 py-5 rounded-2xl font-bold hover:bg-cyan-400/20 hover:border-cyan-300 transition-all duration-300 backdrop-blur-sm hover:scale-105 text-lg relative overflow-hidden"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                                        <span className="relative flex items-center">
                                            📄 My Resumes
                                            <svg className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                            </svg>
                                        </span>
                                    </Link>
                                )
                            ) : (
                                <Link
                                    key="sign-in"
                                    to="/login"
                                    className="group border-2 border-blue-400/80 text-blue-300 px-12 py-5 rounded-2xl font-bold hover:bg-blue-400/20 hover:border-blue-300 transition-all duration-300 backdrop-blur-sm hover:scale-105 text-lg relative overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/10 to-blue-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                                    <span className="relative flex items-center">
                                        🔐 Sign In
                                        <svg className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </span>
                                </Link>
                            )
                        )}
                    </div>
                </div>

                {/* Features Section */}
                <div className="grid md:grid-cols-3 gap-8 mb-20">
                    <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/20 hover:bg-white/15 transition-all duration-500 hover:scale-105 hover:rotate-1 group relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-400/20 to-transparent rounded-bl-3xl"></div>
                        <div className="text-blue-400 text-5xl mb-6 group-hover:scale-110 transition-transform duration-300 relative z-10">🤖</div>
                        <h3 className="text-2xl font-bold mb-4 text-white">AI-Powered Intelligence</h3>
                        <p className="text-gray-200 leading-relaxed">Get intelligent suggestions for content, formatting, keyword optimization, and ATS scoring to maximize your job prospects.</p>
                        <div className="mt-4 flex items-center text-blue-300 text-sm font-medium">
                            <span className="mr-2">✨</span>
                            Smart content optimization
                        </div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/20 hover:bg-white/15 transition-all duration-500 hover:scale-105 hover:-rotate-1 group relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-400/20 to-transparent rounded-bl-3xl"></div>
                        <div className="text-purple-400 text-5xl mb-6 group-hover:scale-110 transition-transform duration-300 relative z-10">⚡</div>
                        <h3 className="text-2xl font-bold mb-4 text-white">Lightning Fast</h3>
                        <p className="text-gray-200 leading-relaxed">Create professional resumes in just 15 minutes with our intuitive builder and pre-filled suggestions.</p>
                        <div className="mt-4 flex items-center text-purple-300 text-sm font-medium">
                            <span className="mr-2">🚀</span>
                            15-minute creation time
                        </div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/20 hover:bg-white/15 transition-all duration-500 hover:scale-105 hover:rotate-1 group relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-cyan-400/20 to-transparent rounded-bl-3xl"></div>
                        <div className="text-cyan-400 text-5xl mb-6 group-hover:scale-110 transition-transform duration-300 relative z-10">📄</div>
                        <h3 className="text-2xl font-bold mb-4 text-white">Premium Templates</h3>
                        <p className="text-gray-200 leading-relaxed">Choose from 25+ professionally designed templates that are loved by recruiters and pass ATS systems.</p>
                        <div className="mt-4 flex items-center text-cyan-300 text-sm font-medium">
                            <span className="mr-2">🎨</span>
                            25+ professional designs
                        </div>
                    </div>
                </div>

                {/* AI Features Highlight */}
                <div className="mb-20 bg-gradient-to-r from-blue-600/80 to-purple-600/80 backdrop-blur-lg rounded-3xl p-10 text-white border border-white/20 shadow-2xl relative overflow-hidden">
                    {/* Decorative background elements */}
                    <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-white/10 to-transparent rounded-bl-full"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-white/5 to-transparent rounded-tr-full"></div>

                    <div className="text-center mb-10 relative z-10">
                        <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 mb-6">
                            <span className="text-yellow-300 text-sm font-medium">🚀 NEW: Advanced AI Features</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-lg">Supercharge Your Job Search</h2>
                        <p className="text-xl opacity-90 max-w-3xl mx-auto drop-shadow-md">
                            Take your job search to the next level with our cutting-edge AI-powered tools designed to give you a competitive edge
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 mb-10">
                        <div className="bg-white/15 rounded-2xl p-8 backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-all duration-300 group">
                            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">🧠</div>
                            <h3 className="text-xl font-bold mb-3">AI Resume Optimization</h3>
                            <p className="text-sm opacity-90 mb-4">
                                Smart bullet points, keyword optimization, ATS scoring, and grammar improvements
                            </p>
                            <div className="flex items-center text-xs text-blue-200">
                                <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                                98% ATS pass rate
                            </div>
                        </div>
                        <div className="bg-white/15 rounded-2xl p-8 backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-all duration-300 group">
                            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">📝</div>
                            <h3 className="text-xl font-bold mb-3">AI Cover Letter Generator</h3>
                            <p className="text-sm opacity-90 mb-4">
                                Personalized cover letters with job analysis and company research
                            </p>
                            <div className="flex items-center text-xs text-purple-200">
                                <span className="w-2 h-2 bg-purple-400 rounded-full mr-2"></span>
                                Personalized content
                            </div>
                        </div>
                        <div className="bg-white/15 rounded-2xl p-8 backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-all duration-300 group">
                            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">🎨</div>
                            <h3 className="text-xl font-bold mb-3">Advanced Template Builder</h3>
                            <p className="text-sm opacity-90 mb-4">
                                Drag-and-drop design tools with industry-specific customizations
                            </p>
                            <div className="flex items-center text-xs text-cyan-200">
                                <span className="w-2 h-2 bg-cyan-400 rounded-full mr-2"></span>
                                Industry optimized
                            </div>
                        </div>
                    </div>

                    <div className="text-center">
                        <Link
                            to="/ai-features"
                            className="bg-white text-blue-600 px-10 py-4 rounded-2xl font-bold hover:bg-gray-100 transition duration-300 inline-flex items-center shadow-xl hover:shadow-2xl transform hover:scale-105"
                        >
                            <span className="mr-3">🚀</span>
                            Explore AI Features
                            <svg className="ml-3 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </Link>
                    </div>
                </div>

                {/* Success Stories / Testimonials */}
                <div className="mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-lg">Success Stories</h2>
                        <p className="text-xl text-gray-200 max-w-3xl mx-auto drop-shadow-md">
                            Join thousands of professionals who landed their dream jobs with PromptCV
                        </p>
                    </div>

                    {/* Dynamic Testimonials */}
                    <div className="grid md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial) => (
                            <div key={testimonial.id} className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/20 hover:bg-white/15 transition-all duration-300 group">
                                <div className="flex items-center mb-6">
                                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                                        {testimonial.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <h4 className="text-white font-semibold">{testimonial.name}</h4>
                                        {testimonial.job_title && testimonial.company && (
                                            <p className="text-blue-300 text-sm">
                                                {testimonial.job_title} @ {testimonial.company}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <div className="flex mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <span key={i} className={`text-lg ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-400'}`}>⭐</span>
                                    ))}
                                </div>
                                <blockquote className="text-gray-200 italic mb-4">
                                    "{testimonial.review}"
                                </blockquote>
                                {testimonial.achievement && (
                                    <div className="text-emerald-400 text-sm font-medium">
                                        ✅ {testimonial.achievement}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Add Your Testimonial Button */}
                    <div className="text-center mt-12">
                        {user ? (
                            <button
                                onClick={() => setShowTestimonialForm(true)}
                                className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-8 py-4 rounded-xl font-semibold hover:from-emerald-600 hover:to-cyan-600 transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                            >
                                ✨ Share Your Success Story
                            </button>
                        ) : (
                            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 max-w-md mx-auto">
                                <p className="text-white mb-4">Want to share your success story?</p>
                                <Link
                                    to="/login"
                                    className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition duration-300"
                                >
                                    Sign In to Add Testimonial
                                </Link>
                            </div>
                        )}
                    </div>
                </div>

                {/* Templates Showcase */}
                <div className="mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-lg">Choose Your Perfect Template</h2>
                        <p className="text-xl text-gray-200 max-w-3xl mx-auto drop-shadow-md">
                            Select from our collection of 9 professionally designed, ATS-optimized resume templates with realistic previews
                        </p>

                        {/* Template categories */}
                        <div className="flex flex-wrap justify-center gap-3 mt-8">
                            <div className="bg-blue-500/20 backdrop-blur-sm rounded-full px-4 py-2 border border-blue-400/30">
                                <span className="text-blue-300 text-sm">💼 Executive</span>
                            </div>
                            <div className="bg-purple-500/20 backdrop-blur-sm rounded-full px-4 py-2 border border-purple-400/30">
                                <span className="text-purple-300 text-sm">💻 Tech</span>
                            </div>
                            <div className="bg-green-500/20 backdrop-blur-sm rounded-full px-4 py-2 border border-green-400/30">
                                <span className="text-green-300 text-sm">🎨 Creative</span>
                            </div>
                            <div className="bg-cyan-500/20 backdrop-blur-sm rounded-full px-4 py-2 border border-cyan-400/30">
                                <span className="text-cyan-300 text-sm">🎓 Academic</span>
                            </div>
                            <div className="bg-orange-500/20 backdrop-blur-sm rounded-full px-4 py-2 border border-orange-400/30">
                                <span className="text-orange-300 text-sm">🚀 Startup</span>
                            </div>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {/* Modern Professional Template */}
                        <div className="bg-white/10 backdrop-blur-lg rounded-xl shadow-2xl overflow-hidden hover:shadow-3xl hover:bg-white/15 transition-all duration-500 border border-white/20 group hover:scale-105">
                            <div className="h-64 bg-gradient-to-br from-slate-50 to-white p-3 relative">
                                <div className="w-full h-full bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
                                    {/* Header Section */}
                                    <div className="bg-gradient-to-r from-blue-600 to-blue-700 h-16 relative">
                                        <div className="absolute inset-0 p-3 flex items-center">
                                            <div className="w-8 h-8 bg-white/20 rounded-full mr-3 flex items-center justify-center">
                                                <span className="text-white text-xs font-bold">JS</span>
                                            </div>
                                            <div>
                                                <div className="text-white text-xs font-bold mb-0.5">John Smith</div>
                                                <div className="text-white/80 text-xs">Software Engineer</div>
                                            </div>
                                            <div className="ml-auto text-right">
                                                <div className="text-white/80 text-xs">john@email.com</div>
                                                <div className="text-white/80 text-xs">+1 (555) 123-4567</div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-3 space-y-2">
                                        <div className="flex gap-2">
                                            <div className="flex-1 space-y-2">
                                                <div className="text-xs font-bold text-gray-800 tracking-wide">EXPERIENCE</div>
                                                <div className="space-y-1">
                                                    <div className="text-xs font-semibold text-gray-700">Senior Software Engineer</div>
                                                    <div className="text-xs text-gray-600">Tech Corp • 2020 - Present</div>
                                                    <div className="text-xs text-gray-500">• Led development of web applications</div>
                                                </div>

                                                <div className="pt-1">
                                                    <div className="text-xs font-bold text-blue-600 tracking-wide">EDUCATION</div>
                                                    <div className="space-y-0.5">
                                                        <div className="text-xs text-gray-600">BS Computer Science</div>
                                                        <div className="text-xs text-gray-500">MIT • 2018 • GPA: 3.8</div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="w-1/3 space-y-2">
                                                <div className="text-xs font-bold text-blue-500 tracking-wide">SKILLS</div>
                                                <div className="space-y-0.5">
                                                    <div className="text-xs text-gray-600">JavaScript</div>
                                                    <div className="text-xs text-gray-600">React.js</div>
                                                    <div className="text-xs text-gray-600">Node.js</div>
                                                    <div className="text-xs text-gray-600">Python</div>
                                                </div>

                                                <div className="pt-1">
                                                    <div className="text-xs font-bold text-blue-500 tracking-wide">CONTACT</div>
                                                    <div className="space-y-0.5">
                                                        <div className="text-xs text-gray-600">LinkedIn</div>
                                                        <div className="text-xs text-gray-600">GitHub</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4">
                                <div className="flex items-center mb-2">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                                    <h3 className="font-bold text-white">Modern Professional</h3>
                                </div>
                                <p className="text-sm text-gray-200 mb-3">Clean header design with perfect ATS compatibility</p>
                                <div className="flex items-center text-xs text-blue-300 mb-3">
                                    <span className="mr-2">⭐</span>
                                    <span>Most Popular • 98% ATS Score</span>
                                </div>
                                <Link
                                    to="/builder?template=modern"
                                    className="block text-center bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2.5 px-4 rounded-lg hover:from-blue-700 hover:to-blue-800 transition duration-300 font-semibold shadow-lg group-hover:shadow-xl"
                                >
                                    Use Template
                                </Link>
                            </div>
                        </div>

                        {/* Classic Executive Template */}
                        <div className="bg-white/10 backdrop-blur-lg rounded-xl shadow-2xl overflow-hidden hover:shadow-3xl hover:bg-white/15 transition-all duration-500 border border-white/20 group hover:scale-105">
                            <div className="h-64 bg-gradient-to-br from-slate-50 to-white p-3 relative">
                                <div className="w-full h-full bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
                                    {/* Classic Header */}
                                    <div className="border-b-2 border-gray-800 p-3">
                                        <div className="text-center space-y-1">
                                            <div className="text-lg font-bold text-gray-900">MICHAEL ANDERSON</div>
                                            <div className="text-sm text-gray-600">Chief Executive Officer</div>
                                            <div className="text-xs text-gray-500">michael.anderson@email.com • (555) 987-6543 • New York, NY</div>
                                        </div>
                                    </div>

                                    {/* Content in columns */}
                                    <div className="p-3 space-y-2">
                                        <div className="flex gap-3">
                                            <div className="flex-1 space-y-2">
                                                {/* Experience Section */}
                                                <div>
                                                    <div className="text-xs font-bold text-gray-800 uppercase mb-1">PROFESSIONAL EXPERIENCE</div>
                                                    <div className="space-y-0.5">
                                                        <div className="text-xs font-semibold text-gray-700">CEO • Fortune Corp</div>
                                                        <div className="text-xs text-gray-500">2018 - Present</div>
                                                        <div className="text-xs text-gray-500">• Led $2B+ revenue growth</div>
                                                    </div>
                                                </div>

                                                {/* Education Section */}
                                                <div>
                                                    <div className="text-xs font-bold text-gray-800 uppercase mb-1">EDUCATION</div>
                                                    <div className="space-y-0.5">
                                                        <div className="text-xs text-gray-700">MBA • Harvard Business School</div>
                                                        <div className="text-xs text-gray-500">Executive Leadership Program</div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Right column */}
                                            <div className="w-1/3 space-y-2">
                                                <div>
                                                    <div className="text-xs font-bold text-gray-800 uppercase mb-1">CORE SKILLS</div>
                                                    <div className="space-y-0.5">
                                                        <div className="text-xs text-gray-500">Strategic Planning</div>
                                                        <div className="text-xs text-gray-500">Team Leadership</div>
                                                        <div className="text-xs text-gray-500">P&L Management</div>
                                                        <div className="text-xs text-gray-500">Business Development</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4">
                                <div className="flex items-center mb-2">
                                    <div className="w-2 h-2 bg-gray-600 rounded-full mr-2"></div>
                                    <h3 className="font-bold text-white">Classic Executive</h3>
                                </div>
                                <p className="text-sm text-gray-200 mb-3">Traditional format preferred by fortune 500 companies</p>
                                <div className="flex items-center text-xs text-gray-300 mb-3">
                                    <span className="mr-2">👔</span>
                                    <span>Corporate Standard • Executive Level</span>
                                </div>
                                <Link
                                    to="/builder?template=classic"
                                    className="block text-center bg-gradient-to-r from-gray-600 to-gray-700 text-white py-2.5 px-4 rounded-lg hover:from-gray-700 hover:to-gray-800 transition duration-300 font-semibold shadow-lg group-hover:shadow-xl"
                                >
                                    Use Template
                                </Link>
                            </div>
                        </div>

                        {/* Creative Designer Template */}
                        <div className="bg-white/10 backdrop-blur-lg rounded-xl shadow-2xl overflow-hidden hover:shadow-3xl hover:bg-white/15 transition-all duration-500 border border-white/20 group hover:scale-105">
                            <div className="h-64 bg-gradient-to-br from-slate-50 to-white p-3 relative">
                                <div className="w-full h-full bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
                                    {/* Creative Header with sidebar */}
                                    <div className="flex h-full">
                                        {/* Left sidebar */}
                                        <div className="w-1/3 bg-gradient-to-b from-purple-600 to-pink-600 p-2 space-y-1">
                                            <div className="w-12 h-12 bg-white/20 rounded-full mx-auto mb-1 flex items-center justify-center">
                                                <span className="text-white text-xs font-bold">SJ</span>
                                            </div>
                                            <div className="text-center">
                                                <div className="text-white text-xs font-bold">SARAH JONES</div>
                                                <div className="text-white/80 text-xs">UI/UX Designer</div>
                                            </div>

                                            <div className="pt-2 space-y-1">
                                                <div className="text-white/90 text-xs font-bold">CONTACT</div>
                                                <div className="space-y-0.5">
                                                    <div className="text-white/70 text-xs">sarah@email.com</div>
                                                    <div className="text-white/70 text-xs">(555) 456-7890</div>
                                                    <div className="text-white/70 text-xs">Portfolio.com</div>
                                                </div>
                                            </div>

                                            <div className="pt-1">
                                                <div className="text-white/90 text-xs font-bold mb-1">SKILLS</div>
                                                <div className="grid grid-cols-2 gap-1">
                                                    <div className="text-white/70 text-xs">Figma</div>
                                                    <div className="text-white/70 text-xs">Adobe</div>
                                                    <div className="text-white/70 text-xs">Sketch</div>
                                                    <div className="text-white/70 text-xs">Prototype</div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Main content */}
                                        <div className="flex-1 p-2 space-y-1">
                                            <div className="text-xs font-bold text-purple-600">EXPERIENCE</div>
                                            <div className="text-xs text-gray-600">Senior UI/UX Designer</div>

                                            <div className="pt-1 space-y-1">
                                                <div className="text-xs font-semibold text-gray-800">Design Studio Pro</div>
                                                <div className="space-y-0.5">
                                                    <div className="text-xs text-gray-500">2019 - Present</div>
                                                    <div className="text-xs text-gray-500">• Led design for 50+ projects</div>
                                                    <div className="text-xs text-gray-500">• Increased user engagement 40%</div>
                                                    <div className="text-xs text-gray-500">• Adobe Creative Suite expertise</div>
                                                </div>
                                            </div>

                                            <div className="pt-1">
                                                <div className="text-xs font-bold text-gray-800 mb-1">EDUCATION</div>
                                                <div className="space-y-0.5">
                                                    <div className="text-xs text-gray-500">BFA Visual Design • Art Institute</div>
                                                    <div className="text-xs text-gray-500">UX Certification • Google</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4">
                                <div className="flex items-center mb-2">
                                    <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-2"></div>
                                    <h3 className="font-bold text-white">Creative Designer</h3>
                                </div>
                                <p className="text-sm text-gray-200 mb-3">Bold sidebar design perfect for creative professionals</p>
                                <div className="flex items-center text-xs text-purple-300 mb-3">
                                    <span className="mr-2">🎨</span>
                                    <span>Creative Industry • Portfolio Ready</span>
                                </div>
                                <Link
                                    to="/builder?template=creative"
                                    className="block text-center bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2.5 px-4 rounded-lg hover:from-purple-700 hover:to-pink-700 transition duration-300 font-semibold shadow-lg group-hover:shadow-xl"
                                >
                                    Use Template
                                </Link>
                            </div>
                        </div>

                        {/* Minimal Clean Template */}
                        <div className="bg-white/10 backdrop-blur-lg rounded-xl shadow-2xl overflow-hidden hover:shadow-3xl hover:bg-white/15 transition-all duration-500 border border-white/20 group hover:scale-105">
                            <div className="h-64 bg-gradient-to-br from-slate-50 to-white p-3 relative">
                                <div className="w-full h-full bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
                                    {/* Minimal design */}
                                    <div className="p-4 space-y-3">
                                        {/* Simple name and title */}
                                        <div className="text-center space-y-1">
                                            <div className="text-xl font-light text-gray-900">Emily Chen</div>
                                            <div className="text-sm text-gray-600">Product Manager</div>
                                            <div className="text-xs text-gray-500">emily.chen@email.com • (555) 321-9876</div>
                                        </div>

                                        {/* Clean line separator */}
                                        <div className="w-full h-px bg-green-500"></div>

                                        {/* Two column content */}
                                        <div className="grid grid-cols-3 gap-3">
                                            <div className="col-span-2 space-y-2">
                                                <div>
                                                    <div className="text-xs font-semibold text-gray-800 mb-1">EXPERIENCE</div>
                                                    <div className="space-y-0.5">
                                                        <div className="text-xs font-medium text-gray-700">Product Manager • TechStart</div>
                                                        <div className="text-xs text-gray-500">2021 - Present</div>
                                                        <div className="text-xs text-gray-500">• Launched 3 successful products</div>
                                                    </div>
                                                </div>

                                                <div>
                                                    <div className="text-xs font-semibold text-gray-800 mb-1">EDUCATION</div>
                                                    <div className="space-y-0.5">
                                                        <div className="text-xs text-gray-700">MBA Business • Stanford</div>
                                                        <div className="text-xs text-gray-500">Product Management Focus</div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <div>
                                                    <div className="text-xs font-semibold text-gray-800 mb-1">SKILLS</div>
                                                    <div className="space-y-0.5">
                                                        <div className="text-xs text-gray-500">Product Strategy</div>
                                                        <div className="text-xs text-gray-500">Agile/Scrum</div>
                                                        <div className="text-xs text-gray-500">Data Analysis</div>
                                                    </div>
                                                </div>

                                                <div>
                                                    <div className="text-xs font-semibold text-gray-800 mb-1">LANGUAGES</div>
                                                    <div className="space-y-0.5">
                                                        <div className="text-xs text-gray-500">English (Native)</div>
                                                        <div className="text-xs text-gray-500">Mandarin (Fluent)</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4">
                                <div className="flex items-center mb-2">
                                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                                    <h3 className="font-bold text-white">Minimal Clean</h3>
                                </div>
                                <p className="text-sm text-gray-200 mb-3">Simple elegance with maximum readability</p>
                                <div className="flex items-center text-xs text-green-300 mb-3">
                                    <span className="mr-2">✨</span>
                                    <span>Ultra Clean • Fast Scan</span>
                                </div>
                                <Link
                                    to="/builder?template=minimal"
                                    className="block text-center bg-gradient-to-r from-green-600 to-emerald-600 text-white py-2.5 px-4 rounded-lg hover:from-green-700 hover:to-emerald-700 transition duration-300 font-semibold shadow-lg group-hover:shadow-xl"
                                >
                                    Use Template
                                </Link>
                            </div>
                        </div>

                        {/* Student Fresh Template */}
                        <div className="bg-white/10 backdrop-blur-lg rounded-xl shadow-2xl overflow-hidden hover:shadow-3xl hover:bg-white/15 transition-all duration-500 border border-white/20 group hover:scale-105">
                            <div className="h-64 bg-gradient-to-br from-slate-50 to-white p-3 relative">
                                <div className="w-full h-full bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
                                    {/* Student header with bright accent */}
                                    <div className="bg-gradient-to-r from-cyan-600 to-blue-600 h-8 flex items-center px-3">
                                        <div className="flex items-center gap-2">
                                            <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                                                <span className="text-cyan-600 text-xs font-bold">AM</span>
                                            </div>
                                            <div className="text-white text-xs font-semibold">ALEX MARTINEZ</div>
                                        </div>
                                        <div className="ml-auto">
                                            <div className="text-white/80 text-xs">alex.martinez@email.com</div>
                                        </div>
                                    </div>

                                    {/* Content with clean layout */}
                                    <div className="p-3 space-y-2">
                                        <div className="text-center space-y-1 border-b border-cyan-200 pb-2">
                                            <div className="text-sm font-bold text-gray-900">Computer Science Graduate</div>
                                            <div className="text-xs text-gray-600">Recent Graduate</div>
                                            <div className="text-xs text-cyan-600">(555) 654-3210 • LinkedIn/alexmartinez</div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="space-y-1">
                                                <div className="text-xs font-bold text-cyan-600">EDUCATION</div>
                                                <div className="space-y-0.5">
                                                    <div className="text-xs font-semibold text-gray-700">BS Computer Science</div>
                                                    <div className="text-xs text-gray-500">State University • 2024</div>
                                                    <div className="text-xs text-gray-500">GPA: 3.7/4.0</div>
                                                </div>
                                            </div>

                                            <div className="space-y-1">
                                                <div className="text-xs font-bold text-cyan-600">PROJECTS</div>
                                                <div className="space-y-0.5">
                                                    <div className="text-xs text-gray-700">Web App Development</div>
                                                    <div className="text-xs text-gray-500">Mobile Game Project</div>
                                                    <div className="text-xs text-gray-500">Data Analysis Tool</div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="pt-1">
                                            <div className="text-xs font-bold text-cyan-600 mb-1">TECHNICAL SKILLS</div>
                                            <div className="grid grid-cols-4 gap-1">
                                                <div className="text-xs text-cyan-700 bg-cyan-50 px-1 rounded">Java</div>
                                                <div className="text-xs text-blue-700 bg-blue-50 px-1 rounded">Python</div>
                                                <div className="text-xs text-green-700 bg-green-50 px-1 rounded">React</div>
                                                <div className="text-xs text-purple-700 bg-purple-50 px-1 rounded">SQL</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4">
                                <div className="flex items-center mb-2">
                                    <div className="w-2 h-2 bg-cyan-500 rounded-full mr-2"></div>
                                    <h3 className="font-bold text-white">Student Fresh</h3>
                                </div>
                                <p className="text-sm text-gray-200 mb-3">Perfect for entry-level and recent graduates</p>
                                <div className="flex items-center text-xs text-cyan-300 mb-3">
                                    <span className="mr-2">🎓</span>
                                    <span>Entry Level • Fresh Graduate • Clean</span>
                                </div>
                                <Link
                                    to="/builder?template=student"
                                    className="block text-center bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-2.5 px-4 rounded-lg hover:from-cyan-700 hover:to-blue-700 transition duration-300 font-semibold shadow-lg group-hover:shadow-xl"
                                >
                                    Use Template
                                </Link>
                            </div>
                        </div>

                        {/* Tech Professional Template */}
                        <div className="bg-white/10 backdrop-blur-lg rounded-xl shadow-2xl overflow-hidden hover:shadow-3xl hover:bg-white/15 transition-all duration-500 border border-white/20 group hover:scale-105">
                            <div className="h-64 bg-gradient-to-br from-slate-50 to-white p-3 relative">
                                <div className="w-full h-full bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
                                    {/* Professional header with photo */}
                                    <div className="flex h-full">
                                        {/* Photo sidebar */}
                                        <div className="w-1/4 bg-gradient-to-b from-slate-800 to-slate-900 p-2 flex flex-col items-center">
                                            <div className="w-12 h-12 bg-white rounded-full mx-auto mb-2 flex items-center justify-center shadow-lg">
                                                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                                                    <span className="text-white text-xs font-bold">DW</span>
                                                </div>
                                            </div>

                                            <div className="text-center mb-2">
                                                <div className="text-white text-xs font-bold">CONTACT</div>
                                                <div className="space-y-1 mt-1">
                                                    <div className="text-white/80 text-xs">david@email.com</div>
                                                    <div className="text-white/80 text-xs">(555) 123-4567</div>
                                                    <div className="text-white/80 text-xs">github.com/david</div>
                                                </div>
                                            </div>

                                            <div>
                                                <div className="text-white text-xs font-bold mb-1">SKILLS</div>
                                                <div className="space-y-1">
                                                    <div className="text-white/70 text-xs">React.js</div>
                                                    <div className="text-white/70 text-xs">Node.js</div>
                                                    <div className="text-white/70 text-xs">Python</div>
                                                    <div className="text-white/70 text-xs">AWS</div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Main content */}
                                        <div className="flex-1 p-3 space-y-2">
                                            <div className="border-b border-gray-200 pb-2">
                                                <div className="text-lg font-bold text-gray-900">DAVID WILSON</div>
                                                <div className="text-sm text-blue-600 font-semibold">Full Stack Developer</div>
                                                <div className="text-xs text-gray-500">San Francisco, CA</div>
                                            </div>

                                            <div className="space-y-2">
                                                <div>
                                                    <div className="text-xs font-bold text-gray-800">EXPERIENCE</div>
                                                    <div className="space-y-1">
                                                        <div className="text-xs font-semibold text-gray-700">Senior Developer • TechCorp</div>
                                                        <div className="text-xs text-gray-500">2021 - Present</div>
                                                        <div className="text-xs text-gray-500">• Built scalable web applications</div>
                                                        <div className="text-xs text-gray-500">• Led team of 5 developers</div>
                                                    </div>
                                                </div>

                                                <div>
                                                    <div className="text-xs font-bold text-gray-800">EDUCATION</div>
                                                    <div className="space-y-0.5">
                                                        <div className="text-xs text-gray-700">BS Computer Science</div>
                                                        <div className="text-xs text-gray-500">Stanford University • 2019</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4">
                                <div className="flex items-center mb-2">
                                    <div className="w-2 h-2 bg-slate-600 rounded-full mr-2"></div>
                                    <h3 className="font-bold text-white">Tech Professional</h3>
                                </div>
                                <p className="text-sm text-gray-200 mb-3">Modern tech resume with profile photo section</p>
                                <div className="flex items-center text-xs text-slate-300 mb-3">
                                    <span className="mr-2">💻</span>
                                    <span>Tech Industry • Professional Photo • ATS Compatible</span>
                                </div>
                                <Link
                                    to="/builder?template=tech"
                                    className="block text-center bg-gradient-to-r from-slate-600 to-slate-700 text-white py-2.5 px-4 rounded-lg hover:from-slate-700 hover:to-slate-800 transition duration-300 font-semibold shadow-lg group-hover:shadow-xl"
                                >
                                    Use Template
                                </Link>
                            </div>
                        </div>

                        {/* Sales Professional Template */}
                        <div className="bg-white/10 backdrop-blur-lg rounded-xl shadow-2xl overflow-hidden hover:shadow-3xl hover:bg-white/15 transition-all duration-500 border border-white/20 group hover:scale-105">
                            <div className="h-64 bg-gradient-to-br from-slate-50 to-white p-3 relative">
                                <div className="w-full h-full bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
                                    {/* Sales header with metrics focus */}
                                    <div className="bg-gradient-to-r from-emerald-600 to-teal-600 h-10 p-2 flex items-center">
                                        <div className="flex items-center gap-2 text-white">
                                            <div className="w-5 h-5 bg-white/20 rounded flex items-center justify-center">
                                                <span className="text-xs font-bold">RD</span>
                                            </div>
                                            <div>
                                                <div className="text-white text-xs font-bold">ROBERT DAVIS</div>
                                                <div className="text-white/70 text-xs">Sales Director</div>
                                            </div>
                                        </div>
                                        <div className="ml-auto flex gap-1">
                                            <div className="bg-white/30 rounded text-xs px-1 py-0.5">
                                                <div className="text-white text-xs">150% Target</div>
                                            </div>
                                            <div className="bg-white/30 rounded text-xs px-1 py-0.5">
                                                <div className="text-white text-xs">$2.5M Revenue</div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content with achievement focus */}
                                    <div className="p-3 space-y-2">
                                        <div className="grid grid-cols-3 gap-2">
                                            <div className="col-span-2 space-y-1.5">
                                                <div className="text-xs font-bold text-emerald-600 tracking-wide">EXPERIENCE</div>
                                                <div className="space-y-1">
                                                    <div className="text-xs font-semibold text-gray-700">Sales Director • Enterprise Corp</div>
                                                    <div className="text-xs text-gray-500">2020 - Present</div>
                                                    <div className="text-xs text-gray-600">• Exceeded targets by 150%</div>
                                                    <div className="text-xs text-gray-600">• Managed $2.5M revenue portfolio</div>
                                                </div>

                                                <div className="pt-1">
                                                    <div className="text-xs font-bold text-emerald-600 tracking-wide">METRICS</div>
                                                    <div className="flex gap-2">
                                                        <div className="text-center">
                                                            <div className="text-xs font-bold text-emerald-700">150%</div>
                                                            <div className="text-xs text-gray-500">Target</div>
                                                        </div>
                                                        <div className="text-center">
                                                            <div className="text-xs font-bold text-teal-700">98%</div>
                                                            <div className="text-xs text-gray-500">Retention</div>
                                                        </div>
                                                        <div className="text-center">
                                                            <div className="text-xs font-bold text-green-700">25</div>
                                                            <div className="text-xs text-gray-500">Clients</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-1.5">
                                                <div className="text-xs font-bold text-emerald-600 tracking-wide">CONTACT</div>
                                                <div className="space-y-0.5">
                                                    <div className="text-xs text-gray-600">robert.davis@email.com</div>
                                                    <div className="text-xs text-gray-600">(555) 789-0123</div>
                                                    <div className="text-xs text-gray-600">Dallas, TX</div>
                                                </div>

                                                <div className="pt-1">
                                                    <div className="text-xs font-bold text-emerald-600 tracking-wide">SKILLS</div>
                                                    <div className="space-y-0.5">
                                                        <div className="text-xs text-gray-600">CRM Management</div>
                                                        <div className="text-xs text-gray-600">Team Leadership</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4">
                                <div className="flex items-center mb-2">
                                    <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></div>
                                    <h3 className="font-bold text-white">Sales Professional</h3>
                                </div>
                                <p className="text-sm text-gray-200 mb-3">Achievement-focused design with metrics</p>
                                <div className="flex items-center text-xs text-emerald-300 mb-3">
                                    <span className="mr-2">📈</span>
                                    <span>Sales • Achievement • Metrics Focused</span>
                                </div>
                                <Link
                                    to="/builder?template=sales"
                                    className="block text-center bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-2.5 px-4 rounded-lg hover:from-emerald-700 hover:to-teal-700 transition duration-300 font-semibold shadow-lg group-hover:shadow-xl"
                                >
                                    Use Template
                                </Link>
                            </div>
                        </div>

                        {/* Marketing Professional Template */}
                        <div className="bg-white/10 backdrop-blur-lg rounded-xl shadow-2xl overflow-hidden hover:shadow-3xl hover:bg-white/15 transition-all duration-500 border border-white/20 group hover:scale-105">
                            <div className="h-64 bg-gradient-to-br from-slate-50 to-white p-3 relative">
                                <div className="w-full h-full bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
                                    {/* Marketing header with accent */}
                                    <div className="bg-gradient-to-r from-pink-600 to-rose-600 h-6 relative flex items-center px-2">
                                        <div className="text-white text-xs font-bold">MARKETING PORTFOLIO</div>
                                        <div className="absolute right-2 top-1 flex gap-1">
                                            <div className="w-1 h-1 bg-white/80 rounded-full"></div>
                                            <div className="w-1 h-1 bg-white/80 rounded-full"></div>
                                            <div className="w-1 h-1 bg-white/80 rounded-full"></div>
                                        </div>
                                    </div>

                                    {/* Content with portfolio style */}
                                    <div className="p-3 space-y-2">
                                        <div className="text-center space-y-1 border-b border-pink-200 pb-2">
                                            <div className="text-lg font-bold text-gray-900">LISA THOMPSON</div>
                                            <div className="text-sm font-medium text-pink-600">Digital Marketing Manager</div>
                                            <div className="text-xs text-gray-600">lisa.thompson@email.com • (555) 432-1098</div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2">
                                            <div className="space-y-1">
                                                <div className="text-xs font-bold text-pink-600">EXPERIENCE</div>
                                                <div className="space-y-0.5">
                                                    <div className="text-xs font-semibold text-gray-700">Marketing Manager • BrandCorp</div>
                                                    <div className="text-xs text-gray-500">2020 - Present</div>
                                                    <div className="text-xs text-gray-500">• 300% social media growth</div>
                                                </div>
                                            </div>

                                            <div className="space-y-1">
                                                <div className="text-xs font-bold text-pink-600">SKILLS</div>
                                                <div className="space-y-0.5">
                                                    <div className="text-xs text-gray-500">Social Media Strategy</div>
                                                    <div className="text-xs text-gray-500">Content Creation</div>
                                                    <div className="text-xs text-gray-500">Google Analytics</div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="pt-1">
                                            <div className="text-xs font-bold text-pink-600 mb-1">KEY CAMPAIGNS</div>
                                            <div className="grid grid-cols-3 gap-1">
                                                <div className="text-center">
                                                    <div className="text-xs font-bold text-pink-700 bg-pink-100 px-1 rounded">Brand Launch</div>
                                                </div>
                                                <div className="text-center">
                                                    <div className="text-xs font-bold text-rose-700 bg-rose-100 px-1 rounded">Social Growth</div>
                                                </div>
                                                <div className="text-center">
                                                    <div className="text-xs font-bold text-red-700 bg-red-100 px-1 rounded">ROI +250%</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4">
                                <div className="flex items-center mb-2">
                                    <div className="w-2 h-2 bg-pink-500 rounded-full mr-2"></div>
                                    <h3 className="font-bold text-white">Marketing Professional</h3>
                                </div>
                                <p className="text-sm text-gray-200 mb-3">Creative design for marketing professionals</p>
                                <div className="flex items-center text-xs text-pink-300 mb-3">
                                    <span className="mr-2">🎯</span>
                                    <span>Marketing • Creative • Brand Focused</span>
                                </div>
                                <Link
                                    to="/builder?template=marketing"
                                    className="block text-center bg-gradient-to-r from-pink-600 to-rose-600 text-white py-2.5 px-4 rounded-lg hover:from-pink-700 hover:to-rose-700 transition duration-300 font-semibold shadow-lg group-hover:shadow-xl"
                                >
                                    Use Template
                                </Link>
                            </div>
                        </div>

                        {/* Executive Premium Template */}
                        <div className="bg-white/10 backdrop-blur-lg rounded-xl shadow-2xl overflow-hidden hover:shadow-3xl hover:bg-white/15 transition-all duration-500 border border-white/20 group hover:scale-105">
                            <div className="h-64 bg-gradient-to-br from-slate-50 to-white p-3 relative">
                                <div className="w-full h-full bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
                                    {/* Executive header with accent bar */}
                                    <div className="bg-gradient-to-r from-indigo-900 to-blue-900 h-3"></div>

                                    <div className="p-3 space-y-2">
                                        {/* Header with profile circle */}
                                        <div className="flex items-center gap-3 border-b border-gray-200 pb-2">
                                            <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-full flex items-center justify-center">
                                                <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-full flex items-center justify-center">
                                                    <span className="text-white text-xs font-bold">JT</span>
                                                </div>
                                            </div>
                                            <div className="flex-1">
                                                <div className="text-lg font-bold text-gray-900">JAMES TAYLOR</div>
                                                <div className="text-sm font-semibold text-indigo-600">Chief Technology Officer</div>
                                                <div className="text-xs text-gray-500">james.taylor@email.com • (555) 901-2345 • Seattle, WA</div>
                                            </div>
                                        </div>

                                        {/* Content in clean columns */}
                                        <div className="grid grid-cols-3 gap-3">
                                            <div className="col-span-2 space-y-2">
                                                <div>
                                                    <div className="text-xs font-bold text-indigo-600 uppercase">EXECUTIVE EXPERIENCE</div>
                                                    <div className="space-y-1">
                                                        <div className="text-xs font-semibold text-gray-800">CTO • InnovateTech Inc.</div>
                                                        <div className="text-xs text-gray-500">2019 - Present</div>
                                                        <div className="text-xs text-gray-500">• Led digital transformation ($50M+ budget)</div>
                                                        <div className="text-xs text-gray-500">• Managed 150+ engineering team</div>
                                                    </div>
                                                </div>

                                                <div>
                                                    <div className="text-xs font-bold text-indigo-600 uppercase">EDUCATION</div>
                                                    <div className="space-y-0.5">
                                                        <div className="text-xs text-gray-700">Executive MBA • Wharton</div>
                                                        <div className="text-xs text-gray-500">MS Computer Science • MIT</div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <div>
                                                    <div className="text-xs font-bold text-indigo-600 uppercase">LEADERSHIP</div>
                                                    <div className="space-y-0.5">
                                                        <div className="text-xs text-gray-500">Strategic Planning</div>
                                                        <div className="text-xs text-gray-500">Digital Innovation</div>
                                                        <div className="text-xs text-gray-500">Team Building</div>
                                                        <div className="text-xs text-gray-500">P&L Management</div>
                                                    </div>
                                                </div>

                                                <div>
                                                    <div className="text-xs font-bold text-indigo-600 uppercase">BOARD ROLES</div>
                                                    <div className="space-y-0.5">
                                                        <div className="text-xs text-gray-500">TechStart Advisory</div>
                                                        <div className="text-xs text-gray-500">Innovation Council</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4">
                                <div className="flex items-center mb-2">
                                    <div className="w-2 h-2 bg-indigo-600 rounded-full mr-2"></div>
                                    <h3 className="font-bold text-white">Executive Premium</h3>
                                </div>
                                <p className="text-sm text-gray-200 mb-3">Premium executive design with professional photo placeholder</p>
                                <div className="flex items-center text-xs text-indigo-300 mb-3">
                                    <span className="mr-2">👑</span>
                                    <span>C-Level • Executive • Board Ready</span>
                                </div>
                                <Link
                                    to="/builder?template=executive"
                                    className="block text-center bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-2.5 px-4 rounded-lg hover:from-indigo-700 hover:to-blue-700 transition duration-300 font-semibold shadow-lg group-hover:shadow-xl"
                                >
                                    Use Template
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="text-center mt-12">
                        <Link
                            to="/builder"
                            className="inline-flex items-center bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white px-10 py-4 rounded-2xl font-bold hover:from-blue-700 hover:via-purple-700 hover:to-blue-800 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 relative overflow-hidden group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                            <span className="relative flex items-center">
                                <span className="mr-3">🎨</span>
                                View All 9 Premium Templates
                                <svg className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </span>
                        </Link>
                    </div>
                </div>

                {/* Pricing Preview */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-white mb-4 drop-shadow-lg">Simple Pricing</h2>
                    <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto drop-shadow-md">
                        Choose the perfect plan for your career journey
                    </p>
                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <div className="bg-white/10 backdrop-blur-lg p-8 rounded-xl shadow-xl border border-white/20 hover:bg-white/15 transition-all duration-300">
                            <h3 className="text-xl font-semibold mb-4 text-white">Basic</h3>
                            <div className="text-4xl font-bold text-blue-400 mb-4">₹49</div>
                            <p className="text-gray-200 mb-6">5 Resume Templates</p>
                            <div className="space-y-2 mb-6 text-left">
                                <div className="flex items-center text-gray-200">
                                    <svg className="w-4 h-4 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                    Professional Templates
                                </div>
                                <div className="flex items-center text-gray-200">
                                    <svg className="w-4 h-4 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                    PDF Download
                                </div>
                                <div className="flex items-center text-gray-200">
                                    <svg className="w-4 h-4 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                    Basic Support
                                </div>
                            </div>
                            <Link
                                to="/pricing"
                                className="block bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-6 rounded-lg hover:from-blue-700 hover:to-blue-800 transition duration-200 font-semibold"
                            >
                                Get Started
                            </Link>
                        </div>
                        <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 backdrop-blur-lg p-8 rounded-xl shadow-2xl border-2 border-blue-400/50 hover:bg-gradient-to-br hover:from-blue-600/25 hover:to-purple-600/25 transition-all duration-300 relative">
                            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                <span className="bg-gradient-to-r from-blue-400 to-purple-400 text-white px-4 py-1 rounded-full text-sm font-semibold">
                                    Most Popular
                                </span>
                            </div>
                            <h3 className="text-xl font-semibold mb-4 text-white">Premium</h3>
                            <div className="text-4xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text mb-4">₹99</div>
                            <p className="text-gray-200 mb-6">Unlimited Templates & AI Features</p>
                            <div className="space-y-2 mb-6 text-left">
                                <div className="flex items-center text-gray-200">
                                    <svg className="w-4 h-4 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                    All Premium Templates
                                </div>
                                <div className="flex items-center text-gray-200">
                                    <svg className="w-4 h-4 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                    AI Resume Optimization
                                </div>
                                <div className="flex items-center text-gray-200">
                                    <svg className="w-4 h-4 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                    AI Cover Letter Generator
                                </div>
                                <div className="flex items-center text-gray-200">
                                    <svg className="w-4 h-4 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                    Priority Support
                                </div>
                            </div>
                            <Link
                                to="/pricing"
                                className="block bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 transition duration-200 font-semibold shadow-lg"
                            >
                                Get Premium
                            </Link>
                        </div>
                    </div>
                </div>

                {/* About Us Section */}
                <div className="mb-16">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-white mb-4 drop-shadow-lg">About PromptCV</h2>
                        <p className="text-xl text-gray-200 max-w-3xl mx-auto drop-shadow-md">
                            Revolutionizing resume creation with the power of artificial intelligence
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left Column - Content */}
                        <div className="space-y-6">
                            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow-xl border border-white/20">
                                <h3 className="text-2xl font-semibold text-white mb-4 flex items-center">
                                    <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-lg mr-3 flex items-center justify-center">
                                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    Our Mission
                                </h3>
                                <p className="text-gray-200 leading-relaxed">
                                    At PromptCV, we believe that everyone deserves a professionally crafted resume that showcases their unique talents and experiences. Our AI-powered platform combines cutting-edge technology with design expertise to help job seekers create standout resumes that get noticed by recruiters and hiring managers.
                                </p>
                            </div>

                            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow-xl border border-white/20">
                                <h3 className="text-2xl font-semibold text-white mb-4 flex items-center">
                                    <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg mr-3 flex items-center justify-center">
                                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    Why Choose PromptCV?
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                                        <p className="text-gray-200"><strong className="text-blue-400">AI-Driven Content:</strong> Our intelligent algorithms analyze your experience and suggest optimized content that highlights your strengths.</p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                                        <p className="text-gray-200"><strong className="text-purple-400">Professional Templates:</strong> Choose from a curated collection of industry-specific templates designed by HR professionals.</p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                                        <p className="text-gray-200"><strong className="text-cyan-400">Instant Results:</strong> Create a polished, professional resume in minutes, not hours.</p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                                        <p className="text-gray-200"><strong className="text-green-400">ATS-Optimized:</strong> All our templates are designed to pass through Applicant Tracking Systems seamlessly.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Stats & Features */}
                        <div className="space-y-6">
                            <div className="bg-gradient-to-br from-blue-600/20 to-indigo-600/20 backdrop-blur-lg p-8 rounded-xl shadow-xl border border-blue-400/30">
                                <h3 className="text-2xl font-semibold text-white mb-6 flex items-center">
                                    <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-lg mr-3 flex items-center justify-center">
                                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                                        </svg>
                                    </div>
                                    Our Impact
                                </h3>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text mb-2">50K+</div>
                                        <p className="text-gray-200">Resumes Created</p>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-transparent bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text mb-2">98%</div>
                                        <p className="text-gray-200">User Satisfaction</p>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text mb-2">25+</div>
                                        <p className="text-gray-200">Professional Templates</p>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-transparent bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text mb-2">15min</div>
                                        <p className="text-gray-200">Average Creation Time</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow-xl border border-white/20 hover:bg-white/15 transition-all duration-300">
                                <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                                    <div className="w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-lg mr-2 flex items-center justify-center">
                                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    </div>
                                    What Our Users Say
                                </h4>
                                <blockquote className="text-gray-200 italic mb-4 pl-4 border-l-2 border-blue-400">
                                    "PromptCV helped me land my dream job! The AI suggestions were spot-on and the templates are incredibly professional. I got 3 interview calls within a week of applying with my new resume."
                                </blockquote>
                                <cite className="text-sm text-blue-300">- Sarah Chen, Software Engineer</cite>
                            </div>

                            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow-xl border border-white/20 hover:bg-white/15 transition-all duration-300">
                                <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                                    <div className="w-6 h-6 bg-gradient-to-r from-green-400 to-blue-400 rounded-lg mr-2 flex items-center justify-center">
                                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    Trusted by Professionals
                                </h4>
                                <p className="text-gray-200 text-sm">
                                    From fresh graduates to senior executives, PromptCV has helped professionals across industries create resumes that get results. Join thousands of successful job seekers who chose PromptCV to advance their careers.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="text-center mt-16">
                        <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-lg rounded-3xl p-12 border border-white/20 relative overflow-hidden">
                            {/* Decorative elements */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/10 to-transparent rounded-bl-full"></div>
                            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-white/5 to-transparent rounded-tr-full"></div>

                            <div className="relative z-10">
                                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Transform Your Career?</h3>
                                <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto">
                                    Join 50,000+ professionals who are already using PromptCV to create stunning resumes and land better jobs
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                    <Link
                                        to="/builder"
                                        className="group bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white px-12 py-5 rounded-2xl font-bold hover:from-blue-700 hover:via-purple-700 hover:to-blue-800 transition-all duration-300 shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 relative overflow-hidden"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                                        <span className="relative flex items-center">
                                            🚀 Start Building Now - It's Free
                                            <svg className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                            </svg>
                                        </span>
                                    </Link>
                                    <div className="text-gray-300 text-sm">
                                        ✅ No credit card required • ✅ Free templates included
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Testimonial Form Modal */}
            {showTestimonialForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                        <TestimonialForm
                            onSuccess={() => {
                                setShowTestimonialForm(false);
                                fetchTestimonials(); // Refresh testimonials
                                // Show success message
                                alert('Thank you for your testimonial! It will be reviewed and published soon.');
                            }}
                            onCancel={() => setShowTestimonialForm(false)}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}

export default Home;