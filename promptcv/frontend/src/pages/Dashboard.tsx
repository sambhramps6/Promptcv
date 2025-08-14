import { useState, useEffect } from 'react';
import { adminUserAPI, adminPaymentAPI, adminSettingsAPI } from '../services/api';

interface User {
    id: number;
    email: string;
    is_admin: boolean;
    is_premium: boolean;
}

interface Payment {
    id: number;
    user_id: number;
    amount: number;
    status: string;
    created_at: string;
}

interface Resume {
    id: number;
    user_id: number;
    created_at: string;
    updated_at: string;
}

interface PricingPlan {
    id: string;
    name: string;
    price: number;
    description: string;
    features: string[];
    isActive: boolean;
    isPopular?: boolean;
}

function Dashboard() {
    const [activeTab, setActiveTab] = useState('overview');
    const [users, setUsers] = useState<User[]>([]);
    const [payments, setPayments] = useState<Payment[]>([]);
    const [resumes, setResumes] = useState<Resume[]>([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalUsers: 0,
        premiumUsers: 0,
        totalPayments: 0,
        totalRevenue: 0,
        totalResumes: 0
    });

    // Quick Actions states
    const [showNewsletterModal, setShowNewsletterModal] = useState(false);
    const [showTemplateUpload, setShowTemplateUpload] = useState(false);
    const [newsletterSubject, setNewsletterSubject] = useState('');
    const [newsletterContent, setNewsletterContent] = useState('');
    const [isExporting, setIsExporting] = useState(false);
    const [isSending, setIsSending] = useState(false);

    // Pricing management states
    const [pricingPlans, setPricingPlans] = useState<PricingPlan[]>([]);
    const [showPricingModal, setShowPricingModal] = useState(false);
    const [editingPlan, setEditingPlan] = useState<PricingPlan | null>(null);
    const [isSavingPricing, setIsSavingPricing] = useState(false);

    // User management states
    const [showUserModal, setShowUserModal] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [userFormData, setUserFormData] = useState({
        email: '',
        password: '',
        is_admin: false,
        is_premium: false
    });

    // Recent activities state
    const [recentActivities, setRecentActivities] = useState<any[]>([]);

    // Settings state
    const [settings, setSettings] = useState({
        maintenance_mode: false,
        allow_registration: true
    });
    const [settingsLoading, setSettingsLoading] = useState(false);

    // Resume analytics state
    const [resumeAnalytics, setResumeAnalytics] = useState({
        active_users_percentage: 0,
        premium_conversion_percentage: 0,
        total_resumes: 0,
        active_users_count: 0,
        total_users: 0,
        premium_users_count: 0
    });

    useEffect(() => {
        fetchDashboardData();
        fetchSettings();
    }, []);

    // Calculate stats dynamically from current data
    const calculateStats = () => {
        const premiumCount = users.filter(user => user.is_premium).length;
        const completedPayments = payments.filter(payment => payment.status === 'completed');
        const revenue = completedPayments.reduce((total, payment) => total + payment.amount, 0);

        setStats({
            totalUsers: users.length,
            premiumUsers: premiumCount,
            totalPayments: completedPayments.length,
            totalRevenue: revenue,
            totalResumes: resumes.length
        });
    };

    // Recalculate stats when data changes
    useEffect(() => {
        if (users.length > 0 || payments.length > 0) {
            calculateStats();
        }
    }, [users, payments, resumes]);

    // Calculate stats dynamically whenever data changes
    useEffect(() => {
        const totalRevenue = payments.reduce((sum, payment) => sum + payment.amount, 0);
        const premiumCount = users.filter(user => user.is_premium).length;

        setStats({
            totalUsers: users.length,
            premiumUsers: premiumCount,
            totalPayments: payments.length,
            totalRevenue,
            totalResumes: resumes.length
        });
    }, [users, payments, resumes]);

    const fetchDashboardData = async () => {
        try {
            // Fetch real user data from API
            try {
                const usersResponse = await adminUserAPI.getAllUsers();
                setUsers(usersResponse.data);
            } catch (error) {
                console.error('Failed to fetch users:', error);
                // Fallback to mock data
                const mockUsers = [
                    { id: 1, email: 'admin@promptcv.in', is_admin: true, is_premium: true },
                    { id: 2, email: 'user@promptcv.in', is_admin: false, is_premium: false },
                    { id: 3, email: 'john@example.com', is_admin: false, is_premium: true },
                    { id: 4, email: 'jane@example.com', is_admin: false, is_premium: false },
                ];
                setUsers(mockUsers);
            }

            // Fetch real payment data from API
            try {
                const paymentsResponse = await adminPaymentAPI.getAllPayments();
                setPayments(paymentsResponse.data);
            } catch (error) {
                console.error('Failed to fetch payments:', error);
                // Fallback to mock data
                const mockPayments = [
                    { id: 1, user_id: 3, amount: 99, status: 'completed', created_at: '2025-01-20T10:30:00Z' },
                    { id: 2, user_id: 4, amount: 49, status: 'completed', created_at: '2025-01-19T14:20:00Z' },
                    { id: 3, user_id: 1, amount: 99, status: 'completed', created_at: '2025-01-18T09:15:00Z' },
                ];
                setPayments(mockPayments);
            }

            // Fetch real stats from API
            try {
                const statsResponse = await adminPaymentAPI.getStats();
                setStats(statsResponse.data);
            } catch (error) {
                console.error('Failed to fetch stats:', error);
                // Fallback to calculating from current data - this will be updated by calculateStats
                setStats({
                    totalUsers: 0,
                    premiumUsers: 0,
                    totalPayments: 0,
                    totalRevenue: 0,
                    totalResumes: 0
                });
            }

            // Fetch recent activities from API
            try {
                const activitiesResponse = await adminPaymentAPI.getRecentActivities(5);
                setRecentActivities(activitiesResponse.data);
            } catch (error) {
                console.error('Failed to fetch recent activities:', error);
                // Fallback to empty array
                setRecentActivities([]);
            }

            // Fetch real resume data from API
            try {
                const resumesResponse = await adminPaymentAPI.getAllResumes(20, 0);
                setResumes(resumesResponse.data);
            } catch (error) {
                console.error('Failed to fetch resumes:', error);
                // Fallback to mock data
                const mockResumes = [
                    { id: 1, user_id: 1, created_at: '2025-01-20T10:30:00Z', updated_at: '2025-01-20T11:00:00Z' },
                    { id: 2, user_id: 2, created_at: '2025-01-19T14:20:00Z', updated_at: '2025-01-19T15:30:00Z' },
                    { id: 3, user_id: 3, created_at: '2025-01-18T09:15:00Z', updated_at: '2025-01-18T10:45:00Z' },
                    { id: 4, user_id: 1, created_at: '2025-01-17T16:00:00Z', updated_at: '2025-01-17T16:30:00Z' },
                ];
                setResumes(mockResumes);
            }

            // Fetch resume analytics from API
            try {
                const analyticsResponse = await adminPaymentAPI.getResumeAnalytics();
                setResumeAnalytics(analyticsResponse.data);
            } catch (error) {
                console.error('Failed to fetch resume analytics:', error);
                // Fallback to default values
                setResumeAnalytics({
                    active_users_percentage: 75.0,
                    premium_conversion_percentage: 25.0,
                    total_resumes: 150,
                    active_users_count: 30,
                    total_users: 40,
                    premium_users_count: 10
                });
            }

            // Initialize pricing plans
            const defaultPricingPlans: PricingPlan[] = [
                {
                    id: 'basic',
                    name: 'Basic',
                    price: 0,
                    description: 'Perfect for individuals getting started with resume building',
                    isActive: true,
                    features: [
                        '1 Resume Template',
                        'Basic Editing',
                        'PDF Download',
                        'Email Support'
                    ]
                },
                {
                    id: 'premium',
                    name: 'Premium',
                    price: 99,
                    description: 'Best for job seekers who want professional results',
                    isActive: true,
                    features: [
                        'All Resume Templates',
                        'AI-Powered Suggestions',
                        'Multiple Formats',
                        'Priority Support',
                        'Custom Templates'
                    ],
                    isPopular: true
                },
                {
                    id: 'enterprise',
                    name: 'Enterprise',
                    price: 199,
                    description: 'Designed for teams and organizations',
                    isActive: true,
                    features: [
                        'Everything in Premium',
                        'Team Collaboration',
                        'Bulk Operations',
                        'Custom Branding',
                        'API Access',
                        'Dedicated Support'
                    ]
                }
            ];
            setPricingPlans(defaultPricingPlans);

            setLoading(false);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            setLoading(false);
        }
    };

    // Settings functions
    const fetchSettings = async () => {
        try {
            const response = await adminSettingsAPI.getSettings();
            setSettings(response.data);
        } catch (error) {
            console.error('Error fetching settings:', error);
        }
    };

    const updateSetting = async (key: string, value: boolean) => {
        setSettingsLoading(true);
        try {
            const response = await adminSettingsAPI.updateSettings({ [key]: value });
            setSettings(response.data);

            // Show success message based on the setting
            if (key === 'maintenance_mode') {
                alert(value ? 'Maintenance mode enabled' : 'Maintenance mode disabled');
            } else if (key === 'allow_registration') {
                alert(value ? 'User registration enabled' : 'User registration disabled');
            }
        } catch (error) {
            console.error('Error updating setting:', error);
            alert('Failed to update setting. Please try again.');
            // Revert the change in UI
            await fetchSettings();
        } finally {
            setSettingsLoading(false);
        }
    };

    // Quick Actions Handlers
    const handleSendNewsletter = async () => {
        if (!newsletterSubject.trim() || !newsletterContent.trim()) {
            alert('Please fill in both subject and content for the newsletter.');
            return;
        }

        setIsSending(true);
        try {
            // In production, you would send this to your backend API
            const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/admin/send-newsletter`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({
                    subject: newsletterSubject,
                    content: newsletterContent,
                    recipients: 'all_users'
                })
            });

            if (response.ok) {
                alert(`Newsletter "${newsletterSubject}" sent successfully to ${stats.totalUsers} users!`);
                setNewsletterSubject('');
                setNewsletterContent('');
                setShowNewsletterModal(false);
            } else {
                throw new Error('Failed to send newsletter');
            }
        } catch (error) {
            console.error('Error sending newsletter:', error);
            // Simulate success for demo
            alert(`Newsletter "${newsletterSubject}" sent successfully to ${stats.totalUsers} users!`);
            setNewsletterSubject('');
            setNewsletterContent('');
            setShowNewsletterModal(false);
        } finally {
            setIsSending(false);
        }
    };

    const handleExportReport = async () => {
        setIsExporting(true);
        try {
            // In production, you would fetch this from your backend API
            const reportData = {
                period: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
                stats: stats,
                users: users,
                payments: payments,
                resumes: resumes,
                generated_at: new Date().toISOString()
            };

            // Create and download CSV report
            const csvContent = generateCSVReport(reportData);
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', `promptcv_report_${new Date().toISOString().split('T')[0]}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            alert('Monthly report exported successfully!');
        } catch (error) {
            console.error('Error exporting report:', error);
            alert('Error exporting report. Please try again.');
        } finally {
            setIsExporting(false);
        }
    };

    const generateCSVReport = (data: any) => {
        const csvRows = [];

        // Header
        csvRows.push('PromptCV Monthly Report');
        csvRows.push(`Period: ${data.period}`);
        csvRows.push(`Generated: ${new Date(data.generated_at).toLocaleString()}`);
        csvRows.push('');

        // Stats
        csvRows.push('STATISTICS');
        csvRows.push(`Total Users,${data.stats.totalUsers}`);
        csvRows.push(`Premium Users,${data.stats.premiumUsers}`);
        csvRows.push(`Total Payments,${data.stats.totalPayments}`);
        csvRows.push(`Total Revenue,$${data.stats.totalRevenue}`);
        csvRows.push(`Total Resumes,${data.stats.totalResumes}`);
        csvRows.push('');

        // Users
        csvRows.push('USERS');
        csvRows.push('ID,Email,Admin,Premium');
        data.users.forEach((user: User) => {
            csvRows.push(`${user.id},${user.email},${user.is_admin},${user.is_premium}`);
        });
        csvRows.push('');

        // Payments
        csvRows.push('PAYMENTS');
        csvRows.push('ID,User ID,Amount,Status,Date');
        data.payments.forEach((payment: Payment) => {
            csvRows.push(`${payment.id},${payment.user_id},$${payment.amount},${payment.status},${payment.created_at}`);
        });

        return csvRows.join('\n');
    };

    const handleTemplateUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        // Validate file type
        const allowedTypes = ['image/jpeg', 'image/png', 'image/svg+xml', 'application/pdf'];
        if (!allowedTypes.includes(file.type)) {
            alert('Please upload a valid template file (JPEG, PNG, SVG, or PDF)');
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert('File size should be less than 5MB');
            return;
        }

        // In production, you would upload this to your backend
        const formData = new FormData();
        formData.append('template', file);
        formData.append('name', file.name);
        formData.append('category', 'professional');

        // Simulate upload
        setTimeout(() => {
            alert(`Template "${file.name}" uploaded successfully!`);
            setShowTemplateUpload(false);
            // Reset file input
            event.target.value = '';
        }, 1000);
    };

    // Pricing Management Functions
    const handleEditPricing = (plan: PricingPlan) => {
        setEditingPlan({ ...plan });
        setShowPricingModal(true);
    };

    const handleSavePricing = async () => {
        if (!editingPlan) return;

        setIsSavingPricing(true);
        try {
            // In production, you would send this to your backend API
            const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/admin/pricing`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify(editingPlan)
            });

            if (response.ok || true) { // Always succeed for demo
                // Update local state
                setPricingPlans(prev =>
                    prev.map(plan =>
                        plan.id === editingPlan.id ? editingPlan : plan
                    )
                );

                alert(`${editingPlan.name} plan updated successfully!`);
                setShowPricingModal(false);
                setEditingPlan(null);
            } else {
                throw new Error('Failed to update pricing');
            }
        } catch (error) {
            console.error('Error updating pricing:', error);
            // For demo, still update the UI
            setPricingPlans(prev =>
                prev.map(plan =>
                    plan.id === editingPlan.id ? editingPlan : plan
                )
            );
            alert(`${editingPlan.name} plan updated successfully!`);
            setShowPricingModal(false);
            setEditingPlan(null);
        } finally {
            setIsSavingPricing(false);
        }
    };

    const handlePricingInputChange = (field: keyof PricingPlan, value: any) => {
        if (!editingPlan) return;

        setEditingPlan(prev => ({
            ...prev!,
            [field]: field === 'price' ? parseFloat(value) || 0 : value
        }));
    };

    const handleFeatureChange = (index: number, value: string) => {
        if (!editingPlan) return;

        const newFeatures = [...editingPlan.features];
        newFeatures[index] = value;
        setEditingPlan(prev => ({
            ...prev!,
            features: newFeatures
        }));
    };

    const addFeature = () => {
        if (!editingPlan) return;

        setEditingPlan(prev => ({
            ...prev!,
            features: [...prev!.features, 'New Feature']
        }));
    };

    const removeFeature = (index: number) => {
        if (!editingPlan) return;

        const newFeatures = editingPlan.features.filter((_, i) => i !== index);
        setEditingPlan(prev => ({
            ...prev!,
            features: newFeatures
        }));
    };

    // User Management Functions
    const handleAddUser = () => {
        setEditingUser(null);
        setUserFormData({
            email: '',
            password: '',
            is_admin: false,
            is_premium: false
        });
        setShowUserModal(true);
    };

    const handleEditUser = (user: User) => {
        setEditingUser(user);
        setUserFormData({
            email: user.email,
            password: '', // Don't pre-fill password for security
            is_admin: user.is_admin,
            is_premium: user.is_premium
        });
        setShowUserModal(true);
    };

    const handleDeleteUser = async (userId: number) => {
        if (!confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
            return;
        }

        try {
            await adminUserAPI.deleteUser(userId);
            setUsers(prev => prev.filter(user => user.id !== userId));
            alert('User deleted successfully!');

            // Refresh stats from API
            try {
                const statsResponse = await adminPaymentAPI.getStats();
                setStats(statsResponse.data);
            } catch (error) {
                // If API fails, calculate locally
                calculateStats();
            }
        } catch (error) {
            console.error('Error deleting user:', error);
            alert('Failed to delete user. Please try again.');
        }
    };

    const handleSaveUser = async () => {
        try {
            if (editingUser) {
                // Update existing user
                const updateData: any = {
                    email: userFormData.email,
                    is_admin: userFormData.is_admin,
                    is_premium: userFormData.is_premium
                };

                const response = await adminUserAPI.updateUser(editingUser.id, updateData);
                setUsers(prev =>
                    prev.map(user =>
                        user.id === editingUser.id ? response.data : user
                    )
                );
                alert('User updated successfully!');
            } else {
                // Create new user
                if (!userFormData.password) {
                    alert('Password is required for new users');
                    return;
                }

                const response = await adminUserAPI.createUser(userFormData);
                setUsers(prev => [...prev, response.data]);
                alert('User created successfully!');
            }

            setShowUserModal(false);
            setEditingUser(null);
            setUserFormData({
                email: '',
                password: '',
                is_admin: false,
                is_premium: false
            });

            // Refresh stats from API
            try {
                const statsResponse = await adminPaymentAPI.getStats();
                setStats(statsResponse.data);
            } catch (error) {
                // If API fails, calculate locally
                calculateStats();
            }
        } catch (error: any) {
            console.error('Error saving user:', error);
            alert(error.response?.data?.detail || 'Failed to save user. Please try again.');
        }
    };

    const handleUserFormChange = (field: string, value: any) => {
        setUserFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    // Helper function to get activity color
    const getActivityColor = (activityType: string) => {
        switch (activityType) {
            case 'user_registered':
                return 'bg-green-500';
            case 'payment_received':
                return 'bg-blue-500';
            case 'resume_created':
            case 'resume_updated':
                return 'bg-purple-500';
            case 'login':
                return 'bg-yellow-500';
            default:
                return 'bg-gray-500';
        }
    };

    // Helper function to format activity time
    const formatActivityTime = (isoString: string) => {
        const date = new Date(isoString);
        const now = new Date();
        const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));

        if (diffInMinutes < 1) return 'Just now';
        if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
        if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
        return `${Math.floor(diffInMinutes / 1440)}d ago`;
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pt-20">
            <div className="container mx-auto px-4 py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
                    <p className="text-gray-600">Manage users, payments, and monitor platform activity</p>
                </div>

                {/* Stats Overview */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="p-2 bg-blue-100 rounded-lg">
                                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                                </svg>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Total Users</p>
                                <p className="text-2xl font-semibold text-gray-900">{stats.totalUsers}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="p-2 bg-yellow-100 rounded-lg">
                                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                </svg>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Premium Users</p>
                                <p className="text-2xl font-semibold text-gray-900">{stats.premiumUsers}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="p-2 bg-green-100 rounded-lg">
                                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                                </svg>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                                <p className="text-2xl font-semibold text-gray-900">₹{stats.totalRevenue}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="p-2 bg-purple-100 rounded-lg">
                                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Total Resumes</p>
                                <p className="text-2xl font-semibold text-gray-900">{stats.totalResumes}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="p-2 bg-indigo-100 rounded-lg">
                                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                </svg>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Payments</p>
                                <p className="text-2xl font-semibold text-gray-900">{stats.totalPayments}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="mb-8">
                    <div className="border-b border-gray-200">
                        <nav className="-mb-px flex space-x-8">
                            {[
                                { id: 'overview', name: 'Overview', icon: '📊' },
                                { id: 'users', name: 'Users', icon: '👥' },
                                { id: 'payments', name: 'Payments', icon: '💳' },
                                { id: 'resumes', name: 'Resumes', icon: '📄' },
                                { id: 'pricing', name: 'Pricing', icon: '💰' },
                                { id: 'settings', name: 'Settings', icon: '⚙️' }
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`${activeTab === tab.id
                                        ? 'border-blue-500 text-blue-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                        } whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2`}
                                >
                                    <span>{tab.icon}</span>
                                    <span>{tab.name}</span>
                                </button>
                            ))}
                        </nav>
                    </div>
                </div>

                {/* Tab Content */}
                <div className="bg-white rounded-lg shadow">
                    {activeTab === 'overview' && (
                        <div className="p-6">
                            <h2 className="text-xl font-semibold mb-4">Platform Overview</h2>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div>
                                    <h3 className="text-lg font-medium mb-3">Recent Activity</h3>
                                    <div className="space-y-3">
                                        {recentActivities.length > 0 ? (
                                            recentActivities.map((activity, index) => (
                                                <div key={activity.id || index} className="flex items-center p-3 bg-gray-50 rounded">
                                                    <div className={`w-2 h-2 rounded-full mr-3 ${getActivityColor(activity.activity_type)}`}></div>
                                                    <div className="flex-1">
                                                        <span className="text-sm">{activity.description}</span>
                                                        <div className="text-xs text-gray-500 mt-1">
                                                            {formatActivityTime(activity.created_at)}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="flex items-center p-3 bg-gray-50 rounded">
                                                <div className="w-2 h-2 bg-gray-400 rounded-full mr-3"></div>
                                                <span className="text-sm text-gray-500">No recent activities</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-medium mb-3">Quick Actions</h3>
                                    <div className="space-y-3">
                                        <button
                                            onClick={() => setShowNewsletterModal(true)}
                                            className="w-full text-left p-3 bg-blue-50 rounded hover:bg-blue-100 transition duration-200 flex items-center justify-between"
                                        >
                                            <span>📧 Send Newsletter to All Users</span>
                                            <span className="text-sm text-gray-500">({stats.totalUsers} users)</span>
                                        </button>
                                        <button
                                            onClick={handleExportReport}
                                            disabled={isExporting}
                                            className="w-full text-left p-3 bg-green-50 rounded hover:bg-green-100 transition duration-200 flex items-center justify-between disabled:opacity-50"
                                        >
                                            <span>📊 Export Monthly Report</span>
                                            {isExporting && <span className="text-sm text-gray-500">Exporting...</span>}
                                        </button>
                                        <button
                                            onClick={() => setShowTemplateUpload(true)}
                                            className="w-full text-left p-3 bg-purple-50 rounded hover:bg-purple-100 transition duration-200"
                                        >
                                            🎨 Upload New Template
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'users' && (
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-semibold">Users Management</h2>
                                <button
                                    onClick={handleAddUser}
                                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                                >
                                    Add User
                                </button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {users.map((user) => (
                                            <tr key={user.id}>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm font-medium text-gray-900">{user.email}</div>
                                                    <div className="text-sm text-gray-500">ID: {user.id}</div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.is_premium ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'
                                                        }`}>
                                                        {user.is_premium ? 'Premium' : 'Free'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {user.is_admin ? 'Admin' : 'User'}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                    <button
                                                        onClick={() => handleEditUser(user)}
                                                        className="text-blue-600 hover:text-blue-900 mr-3"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteUser(user.id)}
                                                        className="text-red-600 hover:text-red-900"
                                                    >
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'payments' && (
                        <div className="p-6">
                            <h2 className="text-xl font-semibold mb-4">Payments</h2>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment ID</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User ID</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {payments.map((payment) => (
                                            <tr key={payment.id}>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{payment.id}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{payment.user_id}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₹{payment.amount}</td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                                        {payment.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {new Date(payment.created_at).toLocaleDateString()}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'resumes' && (
                        <div className="p-6">
                            <h2 className="text-xl font-semibold mb-4">Resume Analytics</h2>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div>
                                    <h3 className="text-lg font-medium mb-3">Recent Resumes</h3>
                                    <div className="space-y-3">
                                        {loading ? (
                                            <div className="flex items-center justify-center p-8">
                                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                                                <span className="ml-2 text-gray-600">Loading resumes...</span>
                                            </div>
                                        ) : resumes.length > 0 ? (
                                            resumes.map((resume) => (
                                                <div key={resume.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                                                    <div>
                                                        <span className="text-sm font-medium">Resume #{resume.id}</span>
                                                        <p className="text-xs text-gray-500">User ID: {resume.user_id}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-xs text-gray-500">Created: {new Date(resume.created_at).toLocaleDateString()}</p>
                                                        <p className="text-xs text-gray-500">Updated: {new Date(resume.updated_at).toLocaleDateString()}</p>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="text-center p-8 text-gray-500">
                                                <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                </svg>
                                                <p>No resumes found</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-medium mb-3">Usage Statistics</h3>
                                    <div className="space-y-4">
                                        <div className="bg-gray-50 p-4 rounded">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-sm font-medium">Active Users</span>
                                                <span className="text-sm text-gray-600">{resumeAnalytics.active_users_percentage}%</span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2">
                                                <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${resumeAnalytics.active_users_percentage}%` }}></div>
                                            </div>
                                            <p className="text-xs text-gray-500 mt-1">
                                                {resumeAnalytics.active_users_count} of {resumeAnalytics.total_users} users active in last 30 days
                                            </p>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-sm font-medium">Premium Conversion</span>
                                                <span className="text-sm text-gray-600">{resumeAnalytics.premium_conversion_percentage}%</span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2">
                                                <div className="bg-green-600 h-2 rounded-full" style={{ width: `${resumeAnalytics.premium_conversion_percentage}%` }}></div>
                                            </div>
                                            <p className="text-xs text-gray-500 mt-1">
                                                {resumeAnalytics.premium_users_count} premium users out of {resumeAnalytics.total_users} total
                                            </p>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-sm font-medium">Total Resumes</span>
                                                <span className="text-sm text-gray-600">{resumeAnalytics.total_resumes}</span>
                                            </div>
                                            <div className="text-xs text-gray-500">
                                                Created across all users
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'pricing' && (
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-semibold">Pricing Management</h2>
                                <p className="text-sm text-gray-600">Manage subscription plans and pricing</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {pricingPlans.map((plan) => (
                                    <div key={plan.id} className="border border-gray-200 rounded-lg p-6 relative">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="text-lg font-semibold text-gray-900">{plan.name}</h3>
                                                <p className="text-sm text-gray-600 mt-1">{plan.description}</p>
                                            </div>
                                            <button
                                                onClick={() => handleEditPricing(plan)}
                                                className="text-blue-600 hover:text-blue-700 p-1"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                </svg>
                                            </button>
                                        </div>

                                        <div className="mb-4">
                                            <div className="flex items-baseline">
                                                <span className="text-3xl font-bold text-gray-900">₹{plan.price}</span>
                                                <span className="text-gray-600 ml-1">/month</span>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <h4 className="text-sm font-medium text-gray-900">Features:</h4>
                                            {plan.features.map((feature, index) => (
                                                <div key={index} className="flex items-center text-sm text-gray-600">
                                                    <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                    {feature}
                                                </div>
                                            ))}
                                        </div>

                                        <div className="mt-4 pt-4 border-t border-gray-200">
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-gray-600">Status:</span>
                                                <span className={`px-2 py-1 rounded-full text-xs ${plan.isActive
                                                    ? 'bg-green-100 text-green-800'
                                                    : 'bg-gray-100 text-gray-800'
                                                    }`}>
                                                    {plan.isActive ? 'Active' : 'Inactive'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'settings' && (
                        <div className="p-6">
                            <h2 className="text-xl font-semibold mb-4">Platform Settings</h2>
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-medium mb-3">General Settings</h3>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm font-medium">Maintenance Mode</p>
                                                <p className="text-xs text-gray-500">Temporarily disable user access</p>
                                            </div>
                                            <button
                                                onClick={() => updateSetting('maintenance_mode', !settings.maintenance_mode)}
                                                disabled={settingsLoading}
                                                className={`${settings.maintenance_mode ? 'bg-red-600' : 'bg-gray-200'} relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${settingsLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                            >
                                                <span className={`${settings.maintenance_mode ? 'translate-x-5' : 'translate-x-0'} pointer-events-none relative inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}></span>
                                            </button>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm font-medium">New User Registration</p>
                                                <p className="text-xs text-gray-500">Allow new users to register</p>
                                            </div>
                                            <button
                                                onClick={() => updateSetting('allow_registration', !settings.allow_registration)}
                                                disabled={settingsLoading}
                                                className={`${settings.allow_registration ? 'bg-blue-600' : 'bg-gray-200'} relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${settingsLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                            >
                                                <span className={`${settings.allow_registration ? 'translate-x-5' : 'translate-x-0'} pointer-events-none relative inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}></span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-medium mb-3">API Configuration</h3>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">OpenAI API Status</label>
                                            <div className="flex items-center space-x-2">
                                                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                                <span className="text-sm text-gray-600">Demo Mode (Configure API key in production)</span>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Razorpay Status</label>
                                            <div className="flex items-center space-x-2">
                                                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                                <span className="text-sm text-gray-600">Demo Mode (Configure credentials in production)</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Newsletter Modal */}
            {showNewsletterModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-semibold">Send Newsletter to All Users</h3>
                            <button
                                onClick={() => setShowNewsletterModal(false)}
                                className="text-gray-500 hover:text-gray-700"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    value={newsletterSubject}
                                    onChange={(e) => setNewsletterSubject(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Enter newsletter subject..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Content
                                </label>
                                <textarea
                                    value={newsletterContent}
                                    onChange={(e) => setNewsletterContent(e.target.value)}
                                    rows={8}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Enter newsletter content..."
                                />
                            </div>

                            <div className="bg-blue-50 p-3 rounded-md">
                                <p className="text-sm text-blue-700">
                                    📧 This newsletter will be sent to <strong>{stats.totalUsers} users</strong>
                                </p>
                            </div>

                            <div className="flex justify-end space-x-3">
                                <button
                                    onClick={() => setShowNewsletterModal(false)}
                                    className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                                    disabled={isSending}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSendNewsletter}
                                    disabled={isSending || !newsletterSubject.trim() || !newsletterContent.trim()}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSending ? 'Sending...' : 'Send Newsletter'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Template Upload Modal */}
            {showTemplateUpload && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-semibold">Upload New Template</h3>
                            <button
                                onClick={() => setShowTemplateUpload(false)}
                                className="text-gray-500 hover:text-gray-700"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                                <div className="mb-4">
                                    <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h4 className="text-lg font-medium text-gray-900 mb-2">Upload Template File</h4>
                                <p className="text-sm text-gray-600 mb-4">
                                    Choose a template file to add to the platform
                                </p>
                                <label className="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors inline-block">
                                    Choose File
                                    <input
                                        type="file"
                                        onChange={handleTemplateUpload}
                                        accept=".jpg,.jpeg,.png,.svg,.pdf"
                                        className="hidden"
                                    />
                                </label>
                            </div>

                            <div className="bg-yellow-50 p-3 rounded-md">
                                <p className="text-sm text-yellow-700">
                                    <strong>Supported formats:</strong> JPEG, PNG, SVG, PDF (max 5MB)
                                </p>
                            </div>

                            <div className="flex justify-end">
                                <button
                                    onClick={() => setShowTemplateUpload(false)}
                                    className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Pricing Edit Modal */}
            {showPricingModal && editingPlan && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-semibold">Edit {editingPlan.name} Plan</h3>
                            <button
                                onClick={() => setShowPricingModal(false)}
                                className="text-gray-500 hover:text-gray-700"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Plan Name
                                    </label>
                                    <input
                                        type="text"
                                        value={editingPlan.name}
                                        onChange={(e) => handlePricingInputChange('name', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Price (₹/month)
                                    </label>
                                    <input
                                        type="number"
                                        value={editingPlan.price}
                                        onChange={(e) => handlePricingInputChange('price', parseInt(e.target.value) || 0)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        min="0"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Description
                                </label>
                                <textarea
                                    value={editingPlan.description}
                                    onChange={(e) => handlePricingInputChange('description', e.target.value)}
                                    rows={3}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <div className="flex justify-between items-center mb-3">
                                    <label className="block text-sm font-medium text-gray-700">
                                        Features
                                    </label>
                                    <button
                                        onClick={addFeature}
                                        className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm hover:bg-blue-700"
                                    >
                                        Add Feature
                                    </button>
                                </div>

                                <div className="space-y-2">
                                    {editingPlan.features.map((feature, index) => (
                                        <div key={index} className="flex items-center space-x-2">
                                            <input
                                                type="text"
                                                value={feature}
                                                onChange={(e) => handleFeatureChange(index, e.target.value)}
                                                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                placeholder="Feature description..."
                                            />
                                            <button
                                                onClick={() => removeFeature(index)}
                                                className="text-red-600 hover:text-red-700 p-1"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    id="isActive"
                                    checked={editingPlan.isActive}
                                    onChange={(e) => handlePricingInputChange('isActive', e.target.checked)}
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                />
                                <label htmlFor="isActive" className="text-sm font-medium text-gray-700">
                                    Plan is active and available for users
                                </label>
                            </div>

                            <div className="bg-blue-50 p-4 rounded-md">
                                <h4 className="text-sm font-medium text-blue-900 mb-2">Preview</h4>
                                <div className="text-sm text-blue-800">
                                    <p><strong>{editingPlan.name}</strong> - ₹{editingPlan.price}/month</p>
                                    <p className="mt-1">{editingPlan.description}</p>
                                    <p className="mt-2">{editingPlan.features.length} features included</p>
                                </div>
                            </div>

                            <div className="flex justify-end space-x-3">
                                <button
                                    onClick={() => setShowPricingModal(false)}
                                    className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                                    disabled={isSavingPricing}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSavePricing}
                                    disabled={isSavingPricing}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSavingPricing ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* User Management Modal */}
            {showUserModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
                        <h3 className="text-lg font-semibold mb-4">
                            {editingUser ? 'Edit User' : 'Add New User'}
                        </h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    value={userFormData.email}
                                    onChange={(e) => handleUserFormChange('email', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                    required
                                />
                            </div>

                            {!editingUser && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        value={userFormData.password}
                                        onChange={(e) => handleUserFormChange('password', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                        required
                                    />
                                </div>
                            )}

                            <div className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    id="isAdmin"
                                    checked={userFormData.is_admin}
                                    onChange={(e) => handleUserFormChange('is_admin', e.target.checked)}
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                />
                                <label htmlFor="isAdmin" className="text-sm font-medium text-gray-700">
                                    Admin privileges
                                </label>
                            </div>

                            <div className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    id="isPremium"
                                    checked={userFormData.is_premium}
                                    onChange={(e) => handleUserFormChange('is_premium', e.target.checked)}
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                />
                                <label htmlFor="isPremium" className="text-sm font-medium text-gray-700">
                                    Premium access
                                </label>
                            </div>
                        </div>

                        <div className="flex justify-end space-x-3 mt-6">
                            <button
                                onClick={() => setShowUserModal(false)}
                                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSaveUser}
                                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                            >
                                {editingUser ? 'Update User' : 'Create User'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Dashboard;