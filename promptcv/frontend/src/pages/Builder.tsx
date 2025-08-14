import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import ResumeForm from '../components/ResumeForm';
import ResumeUpload from '../components/ResumeUpload';

function Builder() {
    const navigate = useNavigate();
    const resumeRef = useRef<HTMLDivElement>(null);
    const [currentStep, setCurrentStep] = useState(1);
    const [selectedTemplate, setSelectedTemplate] = useState('modern');
    const [isSaving, setIsSaving] = useState(false);
    const [showTemplateSelector, setShowTemplateSelector] = useState(false);
    const [previewMode, setPreviewMode] = useState<'html' | 'pdf'>('html');
    const [pdfPreviewUrl, setPdfPreviewUrl] = useState<string | null>(null);
    const [isGeneratingPreview, setIsGeneratingPreview] = useState(false);
    const [lastGeneratedTemplate, setLastGeneratedTemplate] = useState<string>('');
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
    const [resumeData, setResumeData] = useState({
        personalInfo: {
            fullName: '',
            email: '',
            phone: '',
            address: '',
            summary: '',
            profilePicture: undefined
        },
        education: [],
        experience: [],
        skills: [],
        projects: []
    });

    // AI-related state
    const [showAIOptimization, setShowAIOptimization] = useState(false);
    const [isAIGenerating, setIsAIGenerating] = useState(false);

    const templates = [
        { id: 'modern', name: 'Modern Professional', color: 'bg-blue-500', textColor: 'text-blue-600' },
        { id: 'classic', name: 'Classic Executive', color: 'bg-gray-500', textColor: 'text-gray-600' },
        { id: 'creative', name: 'Creative Designer', color: 'bg-purple-500', textColor: 'text-purple-600' },
        { id: 'minimal', name: 'Minimal Clean', color: 'bg-green-500', textColor: 'text-green-600' },
        { id: 'student', name: 'Student Fresh', color: 'bg-cyan-500', textColor: 'text-cyan-600' },
        { id: 'tech', name: 'Tech Professional', color: 'bg-slate-500', textColor: 'text-slate-600' },
        { id: 'sales', name: 'Sales Professional', color: 'bg-emerald-500', textColor: 'text-emerald-600' },
        { id: 'marketing', name: 'Marketing Professional', color: 'bg-pink-500', textColor: 'text-pink-600' },
        { id: 'executive', name: 'Executive Premium', color: 'bg-indigo-500', textColor: 'text-indigo-600' }
    ];

    const steps = [
        { id: 1, name: 'Personal Info', icon: '👤', description: 'Basic information and contact details' },
        { id: 2, name: 'Experience', icon: '💼', description: 'Work history and achievements' },
        { id: 3, name: 'Education', icon: '🎓', description: 'Academic background' },
        { id: 4, name: 'Skills', icon: '⚡', description: 'Technical and soft skills' },
        { id: 5, name: 'Projects', icon: '🚀', description: 'Portfolio and project work' },
        { id: 6, name: 'Review', icon: '✅', description: 'Final review and download' }
    ];

    const getCompletionPercentage = () => {
        let completed = 0;
        if (resumeData.personalInfo.fullName && resumeData.personalInfo.email) completed += 20;
        if (resumeData.experience.length > 0) completed += 20;
        if (resumeData.education.length > 0) completed += 20;
        if (resumeData.skills.length > 0) completed += 20;
        if (resumeData.projects.length > 0) completed += 20;
        return Math.min(completed, 100);
    };

    const getStepStatus = (stepId: number) => {
        if (stepId < currentStep) return 'completed';
        if (stepId === currentStep) return 'current';
        return 'upcoming';
    };

    const handleDataChange = (section: string, data: any) => {
        setResumeData(prev => ({
            ...prev,
            [section]: data
        }));
    };

    const handleResumeExtracted = (extractedData: any) => {
        // Merge extracted data with current resume data
        setResumeData(prev => ({
            personalInfo: {
                ...prev.personalInfo,
                ...extractedData.personalInfo
            },
            experience: extractedData.experience.length > 0 ? extractedData.experience : prev.experience,
            education: extractedData.education.length > 0 ? extractedData.education : prev.education,
            skills: extractedData.skills.length > 0 ? extractedData.skills : prev.skills,
            projects: extractedData.projects.length > 0 ? extractedData.projects : prev.projects
        }));

        // Show success notification and move to next step
        const notification = document.createElement('div');
        notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-2';
        notification.innerHTML = `
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
            </svg>
            <span>Resume imported successfully! Information has been populated automatically.</span>
        `;

        document.body.appendChild(notification);

        // Remove notification after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 5000);

        // Automatically move to step 2 (Experience) after import
        setTimeout(() => {
            setCurrentStep(2);
        }, 1000);
    };

    const handleTemplateChange = (templateId: string) => {
        setSelectedTemplate(templateId);
        setShowTemplateSelector(false);
    };

    // Get user-specific storage key
    const getUserStorageKey = async (): Promise<string> => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/auth/me`, {
                credentials: 'include'
            });
            if (response.ok) {
                const userData = await response.json();
                return `resumeProgress_${userData.email}`;
            }
        } catch (error) {
            console.error('Error getting user info:', error);
        }

        // Fallback to stored userEmail
        const storedEmail = localStorage.getItem('userEmail');
        if (storedEmail) {
            return `resumeProgress_${storedEmail}`;
        }

        return 'resumeProgress_guest'; // Fallback for non-authenticated users
    };

    const handleSaveProgress = async () => {
        setIsSaving(true);
        try {
            const storageKey = await getUserStorageKey();
            const saveData = {
                resumeData,
                selectedTemplate,
                currentStep,
                savedAt: new Date().toISOString()
            };
            localStorage.setItem(storageKey, JSON.stringify(saveData));
            alert('Progress saved successfully!');
        } catch (error) {
            console.error('Error saving progress:', error);
            alert('Error saving progress. Please try again.');
        } finally {
            setIsSaving(false);
        }
    };

    const loadSavedProgress = async () => {
        try {
            const storageKey = await getUserStorageKey();
            const saved = localStorage.getItem(storageKey);
            if (saved) {
                const { resumeData: savedData, selectedTemplate: savedTemplate, currentStep: savedStep } = JSON.parse(saved);
                setResumeData(savedData);
                setSelectedTemplate(savedTemplate);
                setCurrentStep(savedStep);
            }
        } catch (error) {
            console.error('Error loading saved progress:', error);
        }
    };

    const handleClearProgress = async () => {
        if (confirm('Are you sure you want to clear all saved progress? This action cannot be undone.')) {
            try {
                const storageKey = await getUserStorageKey();
                localStorage.removeItem(storageKey);

                // Reset to initial state
                setResumeData({
                    personalInfo: {
                        fullName: '',
                        email: '',
                        phone: '',
                        address: '',
                        summary: '',
                        profilePicture: undefined
                    },
                    education: [],
                    experience: [],
                    skills: [],
                    projects: []
                });
                setSelectedTemplate('modern');
                setCurrentStep(1);

                alert('Progress cleared successfully!');
            } catch (error) {
                console.error('Error clearing progress:', error);
                alert('Error clearing progress. Please try again.');
            }
        }
    };

    const downloadPDF = async () => {
        // Check if user is authenticated
        const isAuthenticated = await checkAuthStatus();
        if (!isAuthenticated) {
            // Show login prompt
            const shouldRedirect = window.confirm(
                'You need to sign in to download your resume as PDF. Would you like to go to the login page?'
            );
            if (shouldRedirect) {
                navigate('/login');
            }
            return;
        }

        if (!resumeRef.current) return;

        try {
            const canvas = await html2canvas(resumeRef.current, {
                scale: 2,
                useCORS: true,
                allowTaint: true,
                backgroundColor: '#ffffff'
            });

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });

            const imgWidth = 210;
            const pageHeight = 295;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            let heightLeft = imgHeight;
            let position = 0;

            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;

            while (heightLeft >= 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }

            const fileName = resumeData.personalInfo.fullName
                ? `${resumeData.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`
                : 'Resume.pdf';

            pdf.save(fileName);
        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('Error generating PDF. Please try again.');
        }
    };

    // Helper function to check authentication status
    const checkAuthStatus = async (): Promise<boolean> => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/auth/me`, {
                credentials: 'include'
            });
            return response.ok;
        } catch (error) {
            console.error('Auth check error:', error);
            return false;
        }
    };

    const generatePDFPreview = async () => {
        setIsGeneratingPreview(true);
        try {
            // Ensure we're temporarily in HTML mode for PDF generation
            const originalMode = previewMode;
            if (originalMode === 'pdf') {
                setPreviewMode('html');
                // Wait for React to re-render the component
                await new Promise(resolve => setTimeout(resolve, 200));
            }

            // Find the resume element
            let elementToCapture = resumeRef.current;
            if (!elementToCapture) {
                elementToCapture = document.getElementById('resume-preview') as HTMLDivElement;
            }

            if (!elementToCapture) {
                throw new Error('Resume preview element not found');
            }

            const canvas = await html2canvas(elementToCapture, {
                scale: 2,
                useCORS: true,
                allowTaint: true,
                backgroundColor: '#ffffff',
                height: elementToCapture.scrollHeight,
                width: elementToCapture.scrollWidth,
                logging: false // Disable console logging
            });

            // Restore original mode
            if (originalMode === 'pdf') {
                setPreviewMode('pdf');
            }

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });

            const imgWidth = 210;
            const pageHeight = 295;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            let heightLeft = imgHeight;
            let position = 0;

            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;

            while (heightLeft >= 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }

            // Generate PDF as blob URL for preview
            const pdfBlob = pdf.output('blob');
            const url = URL.createObjectURL(pdfBlob);

            // Clean up previous URL
            if (pdfPreviewUrl) {
                URL.revokeObjectURL(pdfPreviewUrl);
            }

            setPdfPreviewUrl(url);
            setLastGeneratedTemplate(selectedTemplate);
        } catch (error) {
            console.error('Error generating PDF preview:', error);
            // Show user-friendly error notification
            const notification = document.createElement('div');
            notification.className = 'fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-2';
            notification.innerHTML = `
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
                </svg>
                <span>Failed to generate PDF preview. Please try again or switch to HTML view.</span>
            `;
            document.body.appendChild(notification);
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 5000);
        } finally {
            setIsGeneratingPreview(false);
        }
    };

    // AI Functions
    const handleAIOptimization = () => {
        setShowAIOptimization(true);
    };

    const handleGenerateWithAI = async () => {
        setIsAIGenerating(true);
        try {
            // Placeholder for AI generation functionality
            // This would call your AI service to generate resume content
            const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/ai/generate-resume`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({
                    currentData: resumeData,
                    template: selectedTemplate,
                    preferences: {
                        industry: 'general',
                        experience_level: 'mid'
                    }
                })
            });

            if (response.ok) {
                const aiGeneratedData = await response.json();
                setResumeData(prev => ({
                    ...prev,
                    ...aiGeneratedData
                }));

                // Show success notification
                const notification = document.createElement('div');
                notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-2';
                notification.innerHTML = `
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                    </svg>
                    <span>AI has enhanced your resume content!</span>
                `;
                document.body.appendChild(notification);
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 5000);
            } else {
                throw new Error('AI generation failed');
            }
        } catch (error) {
            console.error('Error generating with AI:', error);
            // Show error notification
            const notification = document.createElement('div');
            notification.className = 'fixed top-4 right-4 bg-yellow-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-2';
            notification.innerHTML = `
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                </svg>
                <span>AI generation temporarily unavailable. Please fill manually.</span>
            `;
            document.body.appendChild(notification);
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 5000);
        } finally {
            setIsAIGenerating(false);
        }
    };

    const handleGrammarCheck = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/ai/grammar-check`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({ resumeData })
            });

            if (response.ok) {
                await response.json(); // Just consume the response
                // Show corrections in a notification or modal
                const notification = document.createElement('div');
                notification.className = 'fixed top-4 right-4 bg-blue-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
                notification.innerHTML = `
                    <div class="flex items-center space-x-2">
                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                        </svg>
                        <span>Grammar check completed!</span>
                    </div>
                `;
                document.body.appendChild(notification);
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 3000);
            }
        } catch (error) {
            console.error('Grammar check error:', error);
        }
    };

    const handleKeywordSuggestions = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/ai/suggest-keywords`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({ resumeData })
            });

            if (response.ok) {
                const keywords = await response.json();
                // Show keywords in a notification
                const notification = document.createElement('div');
                notification.className = 'fixed top-4 right-4 bg-purple-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 max-w-sm';
                notification.innerHTML = `
                    <div class="flex items-start space-x-2">
                        <svg class="w-5 h-5 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" clip-rule="evenodd" />
                        </svg>
                        <div>
                            <p class="font-medium">Suggested Keywords:</p>
                            <p class="text-sm mt-1">${keywords.suggestions?.slice(0, 5).join(', ') || 'Check console for details'}</p>
                        </div>
                    </div>
                `;
                document.body.appendChild(notification);
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 5000);
            }
        } catch (error) {
            console.error('Keyword suggestions error:', error);
        }
    };

    // Generate PDF preview only when switching to PDF mode
    useEffect(() => {
        if (previewMode === 'pdf' && !pdfPreviewUrl) {
            const timer = setTimeout(() => {
                console.log('Generating initial PDF preview...');
                generatePDFPreview();
            }, 500); // Delay to ensure DOM is ready
            return () => clearTimeout(timer);
        }
    }, [previewMode]); // Only depend on previewMode, not resumeData

    // Cleanup PDF preview URL when component unmounts
    useEffect(() => {
        return () => {
            if (pdfPreviewUrl) {
                URL.revokeObjectURL(pdfPreviewUrl);
            }
        };
    }, [pdfPreviewUrl]);

    const getCurrentTemplate = () => {
        return templates.find(t => t.id === selectedTemplate) || templates[0];
    };

    useEffect(() => {
        loadSavedProgress();

        // Check initial authentication status
        checkAuthStatus().then(setIsAuthenticated);

        // Listen for auth changes to reload progress when user logs in/out
        const handleAuthChange = () => {
            // Update authentication status
            checkAuthStatus().then(setIsAuthenticated);

            // Clear current state first
            setResumeData({
                personalInfo: {
                    fullName: '',
                    email: '',
                    phone: '',
                    address: '',
                    summary: '',
                    profilePicture: undefined
                },
                education: [],
                experience: [],
                skills: [],
                projects: []
            });
            setSelectedTemplate('modern');
            setCurrentStep(1);

            // Then load the new user's progress
            setTimeout(() => {
                loadSavedProgress();
            }, 200);
        };

        window.addEventListener('auth-change', handleAuthChange);

        return () => {
            window.removeEventListener('auth-change', handleAuthChange);
        };
    }, []);

    return (
        <div className="min-h-screen relative overflow-hidden pt-20">
            {/* Enhanced Professional Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
                {/* Overlay for better contrast */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/10 to-indigo-800/30"></div>

                {/* Dynamic Gradient Mesh */}
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-500/20 via-transparent to-purple-500/20 animate-pulse" style={{ animationDuration: '8s' }}></div>
                    <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-indigo-500/20 via-transparent to-cyan-500/20 animate-pulse" style={{ animationDuration: '12s', animationDelay: '2s' }}></div>
                </div>

                {/* Professional Floating Elements */}
                <div className="absolute inset-0 overflow-hidden">
                    {/* Large Background Orbs */}
                    <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '6s' }}></div>
                    <div className="absolute top-40 right-20 w-80 h-80 bg-gradient-to-r from-indigo-400/10 to-cyan-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s', animationDuration: '8s' }}></div>
                    <div className="absolute bottom-20 left-1/4 w-72 h-72 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s', animationDuration: '10s' }}></div>
                    <div className="absolute bottom-40 right-1/3 w-64 h-64 bg-gradient-to-r from-teal-400/10 to-blue-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s', animationDuration: '7s' }}></div>

                    {/* Professional Icons with Glow */}
                    <div className="absolute top-32 left-1/3 animate-float" style={{ animationDuration: '6s', animationDelay: '0s' }}>
                        <div className="w-14 h-14 bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl flex items-center justify-center border border-blue-200/50 glow-blue">
                            <svg className="w-7 h-7 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                            </svg>
                        </div>
                    </div>

                    <div className="absolute top-60 right-1/4 animate-float" style={{ animationDuration: '8s', animationDelay: '2s' }}>
                        <div className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-xl shadow-2xl flex items-center justify-center border border-purple-200/50 glow-purple">
                            <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                    </div>

                    <div className="absolute bottom-60 left-1/5 animate-float" style={{ animationDuration: '7s', animationDelay: '3s' }}>
                        <div className="w-13 h-13 bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl flex items-center justify-center border border-indigo-200/50">
                            <svg className="w-7 h-7 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                            </svg>
                        </div>
                    </div>

                    <div className="absolute bottom-32 right-1/5 animate-float" style={{ animationDuration: '5s', animationDelay: '1s' }}>
                        <div className="w-11 h-11 bg-white/90 backdrop-blur-sm rounded-xl shadow-2xl flex items-center justify-center border border-green-200/50">
                            <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Overlay */}
            <div className="relative z-10">
                {/* Header Navigation */}
                <div className="bg-white shadow-sm border-b">
                    <div className="container mx-auto px-4 py-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <button
                                    onClick={() => navigate('/')}
                                    className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                    </svg>
                                    <span>Back to Templates</span>
                                </button>
                                <div className="h-6 w-px bg-gray-300"></div>
                                <h1 className="text-xl font-semibold text-gray-900">Resume Builder</h1>
                            </div>

                            <div className="flex items-center space-x-4">
                                {/* Progress Indicator */}
                                <div className="hidden md:flex items-center space-x-2">
                                    <div className="text-sm text-gray-600">Progress:</div>
                                    <div className="w-32 bg-gray-200 rounded-full h-2">
                                        <div
                                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                            style={{ width: `${getCompletionPercentage()}%` }}
                                        ></div>
                                    </div>
                                    <span className="text-sm font-medium text-gray-700">{getCompletionPercentage()}%</span>
                                </div>

                                {/* Template Selector */}
                                <div className="relative">
                                    <button
                                        onClick={() => setShowTemplateSelector(!showTemplateSelector)}
                                        className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                                    >
                                        <div className={`w-3 h-3 rounded-full ${getCurrentTemplate().color}`}></div>
                                        <span className="text-sm font-medium">{getCurrentTemplate().name}</span>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>

                                    {showTemplateSelector && (
                                        <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border z-50">
                                            <div className="p-3 border-b">
                                                <h3 className="font-medium text-gray-900">Choose Template</h3>
                                            </div>
                                            <div className="p-2">
                                                {templates.map((template) => (
                                                    <button
                                                        key={template.id}
                                                        onClick={() => handleTemplateChange(template.id)}
                                                        className={`w-full flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors ${selectedTemplate === template.id ? 'bg-blue-50 border border-blue-200' : ''
                                                            }`}
                                                    >
                                                        <div className={`w-3 h-3 rounded-full ${template.color}`}></div>
                                                        <span className="text-sm font-medium">{template.name}</span>
                                                        {selectedTemplate === template.id && (
                                                            <svg className="w-4 h-4 text-blue-600 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                            </svg>
                                                        )}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Save Progress Button */}
                                <button
                                    onClick={handleSaveProgress}
                                    disabled={isSaving}
                                    className="flex items-center space-x-2 px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors disabled:opacity-50"
                                >
                                    {isSaving ? (
                                        <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                                    ) : (
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3-3m0 0l-3 3m3-3v12" />
                                        </svg>
                                    )}
                                    <span className="text-sm font-medium">{isSaving ? 'Saving...' : 'Save Progress'}</span>
                                </button>

                                {/* Clear Progress Button */}
                                <button
                                    onClick={handleClearProgress}
                                    className="flex items-center space-x-2 px-4 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                    <span className="text-sm font-medium">Clear Progress</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Progress Steps */}
                <div className="bg-white border-b">
                    <div className="container mx-auto px-4 py-4">
                        <div className="flex items-center justify-between">
                            {steps.map((step, index) => (
                                <div key={step.id} className="flex items-center">
                                    <div className="flex items-center">
                                        <div
                                            className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${getStepStatus(step.id) === 'completed'
                                                ? 'bg-green-500 border-green-500 text-white'
                                                : getStepStatus(step.id) === 'current'
                                                    ? 'bg-blue-500 border-blue-500 text-white'
                                                    : 'bg-gray-100 border-gray-300 text-gray-500'
                                                }`}
                                        >
                                            {getStepStatus(step.id) === 'completed' ? (
                                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                </svg>
                                            ) : (
                                                <span className="text-sm">{step.icon}</span>
                                            )}
                                        </div>
                                        <div className="ml-3 hidden md:block">
                                            <div className={`text-sm font-medium ${getStepStatus(step.id) === 'current' ? 'text-blue-600' : 'text-gray-700'
                                                }`}>
                                                {step.name}
                                            </div>
                                            <div className="text-xs text-gray-500">{step.description}</div>
                                        </div>
                                    </div>
                                    {index < steps.length - 1 && (
                                        <div className={`w-12 h-0.5 mx-4 ${getStepStatus(step.id) === 'completed' ? 'bg-green-500' : 'bg-gray-300'
                                            }`}></div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="container mx-auto px-4 py-8">
                    <div className="grid lg:grid-cols-2 gap-8">
                        {/* Form Section */}
                        <div className="bg-white rounded-xl shadow-lg p-6">
                            <div className="mb-6">
                                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                                    {steps[currentStep - 1]?.name || 'Enter Your Information'}
                                </h2>
                                <p className="text-gray-600">
                                    {steps[currentStep - 1]?.description || 'Build your professional resume with AI assistance'}
                                </p>
                            </div>

                            {/* Resume Upload Component */}
                            <div className="mb-6">
                                <ResumeUpload onResumeExtracted={handleResumeExtracted} />
                            </div>

                            <ResumeForm
                                resumeData={resumeData}
                                onDataChange={handleDataChange}
                            />

                            {/* AI Assistance Section */}
                            <div className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                    <svg className="w-5 h-5 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                                    </svg>
                                    AI Assistance
                                </h3>
                                <p className="text-sm text-gray-600 mb-4">
                                    Let AI help you improve your resume content
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <button
                                        onClick={handleAIOptimization}
                                        className="flex items-center justify-center space-x-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                        <span>✨ Improve Summary with AI</span>
                                    </button>

                                    <button
                                        onClick={handleGrammarCheck}
                                        className="flex items-center justify-center space-x-2 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span>🔍 Check Grammar & Spelling</span>
                                    </button>

                                    <button
                                        onClick={handleKeywordSuggestions}
                                        className="flex items-center justify-center space-x-2 px-4 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                                        </svg>
                                        <span>📝 Suggest Keywords</span>
                                    </button>

                                    <button
                                        onClick={handleGenerateWithAI}
                                        disabled={isAIGenerating}
                                        className="flex items-center justify-center space-x-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isAIGenerating ? (
                                            <>
                                                <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                                </svg>
                                                <span>Generating...</span>
                                            </>
                                        ) : (
                                            <>
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                                </svg>
                                                <span>🤖 Generate with AI</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Quick Add Sections */}
                            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                                <h4 className="text-md font-medium text-gray-900 mb-3">Quick Add Sections</h4>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                    <button
                                        onClick={() => setCurrentStep(2)}
                                        className="flex flex-col items-center justify-center p-3 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
                                    >
                                        <span className="text-xl mb-1">💼</span>
                                        <span className="text-xs font-medium">Add Experience</span>
                                    </button>
                                    <button
                                        onClick={() => setCurrentStep(3)}
                                        className="flex flex-col items-center justify-center p-3 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
                                    >
                                        <span className="text-xl mb-1">🎓</span>
                                        <span className="text-xs font-medium">Add Education</span>
                                    </button>
                                    <button
                                        onClick={() => setCurrentStep(4)}
                                        className="flex flex-col items-center justify-center p-3 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
                                    >
                                        <span className="text-xl mb-1">⚡</span>
                                        <span className="text-xs font-medium">Add Skills</span>
                                    </button>
                                    <button
                                        onClick={() => setCurrentStep(5)}
                                        className="flex flex-col items-center justify-center p-3 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
                                    >
                                        <span className="text-xl mb-1">🏆</span>
                                        <span className="text-xs font-medium">Add Projects</span>
                                    </button>
                                </div>
                            </div>

                            {/* Navigation Buttons */}
                            <div className="flex justify-between mt-8 pt-6 border-t">
                                <button
                                    onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                                    disabled={currentStep === 1}
                                    className="flex items-center space-x-2 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                    </svg>
                                    <span>Previous</span>
                                </button>

                                <button
                                    onClick={() => setCurrentStep(Math.min(6, currentStep + 1))}
                                    disabled={currentStep === 6}
                                    className="flex items-center space-x-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <span>Next</span>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Preview Section */}
                        <div className="bg-white rounded-xl shadow-lg p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold text-gray-900">Live Preview</h2>
                                <div className="flex items-center space-x-4">
                                    {/* Preview Mode Toggle */}
                                    <div className="flex bg-gray-100 rounded-lg p-1">
                                        <button
                                            onClick={() => setPreviewMode('html')}
                                            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${previewMode === 'html'
                                                ? 'bg-white text-blue-600 shadow-sm'
                                                : 'text-gray-600 hover:text-gray-900'
                                                }`}
                                        >
                                            <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                            </svg>
                                            HTML
                                        </button>
                                        <button
                                            onClick={() => setPreviewMode('pdf')}
                                            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${previewMode === 'pdf'
                                                ? 'bg-white text-red-600 shadow-sm'
                                                : 'text-gray-600 hover:text-gray-900'
                                                }`}
                                        >
                                            <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                            </svg>
                                            PDF
                                        </button>
                                    </div>

                                    <div className="flex items-center space-x-2">
                                        <div className={`w-3 h-3 rounded-full ${getCurrentTemplate().color}`}></div>
                                        <span className="text-sm font-medium text-gray-600">{getCurrentTemplate().name}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="border rounded-lg bg-white shadow-inner overflow-hidden">
                                {previewMode === 'html' ? (
                                    <div ref={resumeRef} className="min-h-96" id="resume-preview">
                                        {selectedTemplate === 'modern' && (
                                            <div className="p-8 bg-white font-sans leading-normal" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
                                                {/* Enhanced Modern Professional Header */}
                                                <div className="relative mb-8">
                                                    <div className="absolute -top-8 -left-8 -right-8 h-32 bg-gradient-to-r from-blue-600 to-blue-800"></div>
                                                    <div className="relative z-10 pt-6 pb-4">
                                                        <div className="flex items-center gap-6">
                                                            {resumeData.personalInfo.profilePicture && (
                                                                <div className="relative">
                                                                    <img
                                                                        src={resumeData.personalInfo.profilePicture}
                                                                        alt="Profile"
                                                                        className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                                                                    />
                                                                </div>
                                                                )}                                                            <div className="text-white">
                                                                <h1 className="text-4xl font-bold tracking-tight mb-2">
                                                                    {resumeData.personalInfo.fullName || 'YOUR NAME'}
                                                                </h1>
                                                                <p className="text-blue-100 font-medium text-xl mb-3">Professional Title</p>
                                                                <div className="flex flex-wrap gap-4 text-sm text-blue-100">
                                                                    <div className="flex items-center gap-1">
                                                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                                            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                                                            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                                                        </svg>
                                                                        <span>{resumeData.personalInfo.email || 'email@example.com'}</span>
                                                                    </div>
                                                                    <div className="flex items-center gap-1">
                                                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                                                        </svg>
                                                                        <span>{resumeData.personalInfo.phone || '(555) 123-4567'}</span>
                                                                    </div>
                                                                    <div className="flex items-center gap-1">
                                                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                                        </svg>
                                                                        <span>{resumeData.personalInfo.address || 'City, State'}</span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-12 gap-8">
                                                    {/* Main Content - Left Column */}
                                                    <div className="col-span-8 space-y-7">
                                                        {resumeData.personalInfo.summary && (
                                                            <section>
                                                                <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600 uppercase tracking-wide">
                                                                    Professional Summary
                                                                </h2>
                                                                <p className="text-gray-700 leading-relaxed text-justify">{resumeData.personalInfo.summary}</p>
                                                            </section>
                                                        )}

                                                        <section>
                                                            <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600 uppercase tracking-wide">
                                                                Professional Experience
                                                            </h2>
                                                            {resumeData.experience && resumeData.experience.length > 0 ? (
                                                                <div className="space-y-6">
                                                                    {resumeData.experience.map((exp: any, index: number) => (
                                                                        <div key={index} className="relative pl-6">
                                                                            <div className="absolute left-0 top-2 w-3 h-3 bg-blue-600 rounded-full"></div>
                                                                            <div className="absolute left-1.5 top-5 w-0.5 h-full bg-gray-200"></div>
                                                                            <div>
                                                                                <h3 className="text-lg font-bold text-gray-900">{exp.title || 'Job Title'}</h3>
                                                                                <p className="text-blue-600 font-semibold text-base">{exp.company || 'Company Name'}</p>
                                                                                <p className="text-gray-500 text-sm mb-3 italic">{exp.duration || 'Duration'}</p>
                                                                                {exp.description && (
                                                                                    <div className="text-gray-700 leading-relaxed">
                                                                                        {exp.description.split('\n').map((line: string, i: number) => (
                                                                                            <p key={i} className="mb-2">{line}</p>
                                                                                        ))}
                                                                                    </div>
                                                                                )}
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            ) : (
                                                                <div className="text-gray-500 italic">Add your work experience to showcase your professional journey</div>
                                                            )}
                                                        </section>

                                                        {resumeData.projects && resumeData.projects.length > 0 && (
                                                            <section>
                                                                <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600 uppercase tracking-wide">
                                                                    Key Projects
                                                                </h2>
                                                                <div className="space-y-4">
                                                                    {resumeData.projects.map((project: any, index: number) => (
                                                                        <div key={index} className="bg-gray-50 p-4 rounded-lg">
                                                                            <h3 className="font-bold text-gray-900 text-base">{project.name || 'Project Name'}</h3>
                                                                            {project.description && (
                                                                                <p className="text-gray-700 mt-2 text-sm leading-relaxed">{project.description}</p>
                                                                            )}
                                                                            {project.technologies && project.technologies.trim() !== '' && (
                                                                                <div className="mt-2">
                                                                                    <span className="text-xs font-medium text-blue-600">Technologies: {project.technologies}</span>
                                                                                </div>
                                                                            )}
                                                                            {project.link && project.link.trim() !== '' && (
                                                                                <div className="mt-1">
                                                                                    <span className="text-xs text-blue-500">🔗 {project.link}</span>
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </section>
                                                        )}
                                                    </div>

                                                    {/* Sidebar - Right Column */}
                                                    <div className="col-span-4 space-y-6">
                                                        {/* Skills Section */}
                                                        <section className="bg-gray-50 p-5 rounded-lg">
                                                            <h2 className="text-lg font-bold text-gray-900 mb-4 uppercase tracking-wide">Skills</h2>
                                                            {resumeData.skills && resumeData.skills.length > 0 ? (
                                                                <div className="space-y-3">
                                                                    {resumeData.skills.map((skill: any, index: number) => (
                                                                        <div key={skill.id || index} className="border-l-4 border-blue-600 pl-3">
                                                                            <div className="text-gray-900 font-medium">
                                                                                {typeof skill === 'string' ? skill : skill.name || 'Skill'}
                                                                            </div>
                                                                            {typeof skill === 'object' && skill.level && skill.level.trim() !== '' && (
                                                                                <div className="text-sm text-gray-600 mt-1">
                                                                                    Level: <span className="font-medium text-blue-600">{skill.level}</span>
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            ) : (
                                                                <div className="text-gray-500 italic">Add your technical and professional skills</div>
                                                            )}
                                                        </section>

                                                        {/* Education Section */}
                                                        <section className="bg-blue-50 p-5 rounded-lg">
                                                            <h2 className="text-lg font-bold text-gray-900 mb-4 uppercase tracking-wide">Education</h2>
                                                            {resumeData.education && resumeData.education.length > 0 ? (
                                                                <div className="space-y-4">
                                                                    {resumeData.education.map((edu: any, index: number) => (
                                                                        <div key={index} className="border-l-4 border-blue-600 pl-3">
                                                                            <h3 className="font-bold text-gray-900">{edu.degree || 'Degree'}</h3>
                                                                            <p className="text-blue-600 font-medium">{edu.institution || 'Institution'}</p>
                                                                            <div className="text-gray-600 text-sm mt-1">
                                                                                <span>{edu.year || 'Year'}</span>
                                                                                {edu.gpa && edu.gpa.trim() !== '' && (
                                                                                    <span className="ml-2 font-medium">• GPA: {edu.gpa}</span>
                                                                                )}
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            ) : (
                                                                <div className="text-gray-500 italic">Add your educational background</div>
                                                            )}
                                                        </section>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {selectedTemplate === 'classic' && (
                                            <div className="p-8 bg-white font-serif" style={{ fontFamily: 'Georgia, serif' }}>
                                                {/* Elegant Classic Executive Header */}
                                                <div className="text-center mb-8 pb-6 border-b-4 border-gray-800">
                                                    <h1 className="text-4xl font-bold text-gray-900 tracking-wider mb-3" style={{ letterSpacing: '0.1em' }}>
                                                        {resumeData.personalInfo.fullName || 'YOUR NAME'}
                                                    </h1>
                                                    <p className="text-gray-700 font-medium text-xl mb-4">Senior Executive Professional</p>
                                                    <div className="flex justify-center items-center space-x-6 text-sm text-gray-600">
                                                        <div className="flex items-center space-x-2">
                                                            <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                                                            <span>{resumeData.personalInfo.email || 'email@example.com'}</span>
                                                        </div>
                                                        <div className="flex items-center space-x-2">
                                                            <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                                                            <span>{resumeData.personalInfo.phone || '(555) 123-4567'}</span>
                                                        </div>
                                                        <div className="flex items-center space-x-2">
                                                            <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                                                            <span>{resumeData.personalInfo.address || 'City, State'}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="space-y-8">
                                                    {resumeData.personalInfo.summary && (
                                                        <section>
                                                            <h2 className="text-xl font-bold text-gray-900 tracking-widest mb-4 text-center">
                                                                <span className="border-b-2 border-gray-800 pb-1">EXECUTIVE SUMMARY</span>
                                                            </h2>
                                                            <p className="text-gray-700 leading-relaxed text-justify text-base italic">{resumeData.personalInfo.summary}</p>
                                                        </section>
                                                    )}

                                                    <section>
                                                        <h2 className="text-xl font-bold text-gray-900 tracking-widest mb-5 text-center">
                                                            <span className="border-b-2 border-gray-800 pb-1">PROFESSIONAL EXPERIENCE</span>
                                                        </h2>
                                                        {resumeData.experience && resumeData.experience.length > 0 ? (
                                                            <div className="space-y-6">
                                                                {resumeData.experience.map((exp: any, index: number) => (
                                                                    <div key={index} className="border-l-4 border-gray-800 pl-6 pb-4 border-b border-gray-200 last:border-b-0">
                                                                        <div className="flex justify-between items-start mb-2">
                                                                            <div>
                                                                                <h3 className="text-lg font-bold text-gray-900">{exp.title || 'Executive Position'}</h3>
                                                                                <p className="text-gray-700 font-semibold text-base">{exp.company || 'Company Name'}</p>
                                                                            </div>
                                                                            <p className="text-gray-600 font-medium text-sm">{exp.duration || 'Duration'}</p>
                                                                        </div>
                                                                        {exp.description && (
                                                                            <div className="text-gray-700 leading-relaxed mt-3">
                                                                                {exp.description.split('\n').map((line: string, i: number) => (
                                                                                    <p key={i} className="mb-2">{line}</p>
                                                                                ))}
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        ) : (
                                                            <div className="text-gray-500 italic text-center">Add your executive experience to demonstrate your leadership journey</div>
                                                        )}
                                                    </section>

                                                    <div className="grid grid-cols-2 gap-10">
                                                        <section>
                                                            <h2 className="text-lg font-bold text-gray-900 tracking-widest mb-4 text-center">
                                                                <span className="border-b-2 border-gray-800 pb-1">EDUCATION</span>
                                                            </h2>
                                                            {resumeData.education && resumeData.education.length > 0 ? (
                                                                <div className="space-y-4">
                                                                    {resumeData.education.map((edu: any, index: number) => (
                                                                        <div key={index} className="text-center">
                                                                            <h3 className="font-bold text-gray-900 text-base">{edu.degree || 'Degree'}</h3>
                                                                            <p className="text-gray-700 font-medium">{edu.institution || 'Institution'}</p>
                                                                            <div className="text-gray-600 text-sm mt-1">
                                                                                <span>{edu.year || 'Year'}</span>
                                                                                {edu.gpa && edu.gpa.trim() !== '' && (
                                                                                    <span className="ml-2 font-medium">• GPA: {edu.gpa}</span>
                                                                                )}
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            ) : (
                                                                <div className="text-gray-500 italic text-center">Add your educational credentials</div>
                                                            )}
                                                        </section>

                                                        <section>
                                                            <h2 className="text-lg font-bold text-gray-900 tracking-widest mb-4 text-center">
                                                                <span className="border-b-2 border-gray-800 pb-1">CORE COMPETENCIES</span>
                                                            </h2>
                                                            {resumeData.skills && resumeData.skills.length > 0 ? (
                                                                <div className="grid grid-cols-1 gap-2">
                                                                    {resumeData.skills.map((skill: any, index: number) => (
                                                                        <div key={skill.id || index} className="text-gray-700 text-center">
                                                                            <span className="font-medium">
                                                                                {typeof skill === 'string' ? skill : skill.name || 'Skill'}
                                                                            </span>
                                                                            {typeof skill === 'object' && skill.level && skill.level.trim() !== '' && (
                                                                                <span className="text-gray-500 text-sm ml-2">({skill.level})</span>
                                                                            )}
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            ) : (
                                                                <div className="text-gray-500 italic text-center">Add your professional competencies</div>
                                                            )}
                                                        </section>
                                                    </div>

                                                    {resumeData.projects && resumeData.projects.length > 0 && (
                                                        <section>
                                                            <h2 className="text-lg font-bold text-gray-900 tracking-widest mb-4 text-center">
                                                                <span className="border-b-2 border-gray-800 pb-1">KEY INITIATIVES</span>
                                                            </h2>
                                                            <div className="space-y-4">
                                                                {resumeData.projects.map((project: any, index: number) => (
                                                                    <div key={index} className="border border-gray-300 p-4 rounded-none">
                                                                        <h3 className="font-bold text-gray-900 text-center mb-2">{project.name || 'Project Name'}</h3>
                                                                        {project.description && (
                                                                            <p className="text-gray-700 text-sm leading-relaxed text-center">{project.description}</p>
                                                                        )}
                                                                        {project.technologies && project.technologies.trim() !== '' && (
                                                                            <div className="mt-2 text-center">
                                                                                <span className="text-xs font-medium text-gray-600">Technologies: {project.technologies}</span>
                                                                            </div>
                                                                        )}
                                                                        {project.link && project.link.trim() !== '' && (
                                                                            <div className="mt-1 text-center">
                                                                                <span className="text-xs text-gray-500">{project.link}</span>
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </section>
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        {selectedTemplate === 'creative' && (
                                            <div className="bg-white flex h-full min-h-96 font-sans" style={{ fontFamily: 'Poppins, sans-serif' }}>
                                                {/* Enhanced Creative Sidebar */}
                                                <div className="w-2/5 bg-gradient-to-br from-purple-600 via-pink-500 to-purple-700 p-6 text-white relative overflow-hidden">
                                                    {/* Decorative Background Pattern */}
                                                    <div className="absolute inset-0 opacity-10">
                                                        <div className="absolute top-10 left-10 w-20 h-20 border-2 border-white rounded-full"></div>
                                                        <div className="absolute bottom-20 right-5 w-16 h-16 bg-white/20 rounded-lg rotate-45"></div>
                                                        <div className="absolute top-1/2 right-10 w-8 h-8 bg-white/30 rounded-full"></div>
                                                    </div>

                                                    <div className="relative z-10">
                                                        <div className="text-center mb-8">
                                                            <div className="w-28 h-28 bg-white/20 backdrop-blur-sm rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg border-2 border-white/30">
                                                                {resumeData.personalInfo.profilePicture ? (
                                                                    <img
                                                                        src={resumeData.personalInfo.profilePicture}
                                                                        alt="Profile"
                                                                        className="w-24 h-24 rounded-full object-cover"
                                                                    />
                                                                ) : (
                                                                    <span className="text-white text-2xl font-bold">
                                                                        {resumeData.personalInfo.fullName ? resumeData.personalInfo.fullName.split(' ').map(n => n[0]).join('') : 'YN'}
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <h1 className="text-2xl font-bold mb-2">{resumeData.personalInfo.fullName || 'YOUR NAME'}</h1>
                                                            <p className="text-white/90 font-medium">Creative Professional</p>
                                                        </div>

                                                        <div className="space-y-6">
                                                            <section>
                                                                <h3 className="font-bold text-white mb-3 flex items-center">
                                                                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                                                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                                                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                                                    </svg>
                                                                    CONTACT
                                                                </h3>
                                                                <div className="space-y-2 text-sm">
                                                                    <p className="text-white/80 flex items-center">
                                                                        <span className="w-1 h-1 bg-white rounded-full mr-2"></span>
                                                                        {resumeData.personalInfo.email || 'email@example.com'}
                                                                    </p>
                                                                    <p className="text-white/80 flex items-center">
                                                                        <span className="w-1 h-1 bg-white rounded-full mr-2"></span>
                                                                        {resumeData.personalInfo.phone || '(555) 123-4567'}
                                                                    </p>
                                                                    <p className="text-white/80 flex items-center">
                                                                        <span className="w-1 h-1 bg-white rounded-full mr-2"></span>
                                                                        {resumeData.personalInfo.address || 'City, State'}
                                                                    </p>
                                                                </div>
                                                            </section>

                                                            <section>
                                                                <h3 className="font-bold text-white mb-3 flex items-center">
                                                                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                                                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                                    </svg>
                                                                    CREATIVE SKILLS
                                                                </h3>
                                                                {resumeData.skills && resumeData.skills.length > 0 ? (
                                                                    <div className="space-y-3">
                                                                        {resumeData.skills.slice(0, 8).map((skill: any, index: number) => (
                                                                            <div key={skill.id || index} className="bg-white/10 backdrop-blur-sm rounded-lg p-2">
                                                                                <div className="text-white/90 text-sm font-medium">
                                                                                    {typeof skill === 'string' ? skill : skill.name || 'Skill'}
                                                                                </div>
                                                                                {typeof skill === 'object' && skill.level && skill.level.trim() !== '' && (
                                                                                    <div className="text-white/70 text-xs mt-1">{skill.level}</div>
                                                                                )}
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                ) : (
                                                                    <p className="text-white/70 text-sm">Add your creative skills...</p>
                                                                )}
                                                            </section>

                                                            {resumeData.education && resumeData.education.length > 0 && (
                                                                <section>
                                                                    <h3 className="font-bold text-white mb-3 flex items-center">
                                                                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                                                            <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.75 2.524z" />
                                                                        </svg>
                                                                        EDUCATION
                                                                    </h3>
                                                                    <div className="space-y-3">
                                                                        {resumeData.education.slice(0, 2).map((edu: any, index: number) => (
                                                                            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-2">
                                                                                <div className="text-white/90 text-sm font-medium">{edu.degree || 'Degree'}</div>
                                                                                <div className="text-white/70 text-xs">{edu.institution || 'Institution'}</div>
                                                                                <div className="text-white/60 text-xs mt-1">
                                                                                    {edu.year || 'Year'}
                                                                                    {edu.gpa && edu.gpa.trim() !== '' && ` • GPA: ${edu.gpa}`}
                                                                                </div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </section>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Enhanced Main Content */}
                                                <div className="flex-1 p-8 bg-gradient-to-br from-gray-50 to-white">
                                                    {resumeData.personalInfo.summary && (
                                                        <section className="mb-8">
                                                            <h2 className="text-2xl font-bold text-purple-600 mb-4 flex items-center">
                                                                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-3 flex items-center justify-center">
                                                                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                                        <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                                                                        <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 2V6a1 1 0 112 0v1a1 1 0 11-2 0zm3 4a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                                                                    </svg>
                                                                </div>
                                                                CREATIVE VISION
                                                            </h2>
                                                            <p className="text-gray-700 leading-relaxed bg-white p-4 rounded-lg shadow-sm border-l-4 border-purple-500">{resumeData.personalInfo.summary}</p>
                                                        </section>
                                                    )}

                                                    <section className="mb-8">
                                                        <h2 className="text-2xl font-bold text-purple-600 mb-4 flex items-center">
                                                            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-3 flex items-center justify-center">
                                                                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                                    <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                                                                    <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
                                                                </svg>
                                                            </div>
                                                            CREATIVE EXPERIENCE
                                                        </h2>
                                                        {resumeData.experience && resumeData.experience.length > 0 ? (
                                                            <div className="space-y-6">
                                                                {resumeData.experience.map((exp: any, index: number) => (
                                                                    <div key={index} className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-pink-500">
                                                                        <div className="flex justify-between items-start mb-3">
                                                                            <div>
                                                                                <h3 className="text-xl font-bold text-gray-900">{exp.title || 'Creative Role'}</h3>
                                                                                <p className="text-purple-600 font-semibold">{exp.company || 'Creative Studio'}</p>
                                                                            </div>
                                                                            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">{exp.duration || 'Duration'}</span>
                                                                        </div>
                                                                        {exp.description && (
                                                                            <div className="text-gray-700 leading-relaxed">
                                                                                {exp.description.split('\n').map((line: string, i: number) => (
                                                                                    <p key={i} className="mb-2">{line}</p>
                                                                                ))}
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        ) : (
                                                            <div className="text-gray-500 italic bg-white p-6 rounded-lg">Add your creative experience to showcase your artistic journey</div>
                                                        )}
                                                    </section>

                                                    {resumeData.projects && resumeData.projects.length > 0 && (
                                                        <section>
                                                            <h2 className="text-2xl font-bold text-purple-600 mb-4 flex items-center">
                                                                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-3 flex items-center justify-center">
                                                                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                                        <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                                                                    </svg>
                                                                </div>
                                                                CREATIVE PORTFOLIO
                                                            </h2>
                                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                                {resumeData.projects.map((project: any, index: number) => (
                                                                    <div key={index} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                                                                        <h3 className="font-bold text-gray-900 mb-2">{project.name || 'Project Name'}</h3>
                                                                        {project.description && (
                                                                            <p className="text-gray-700 text-sm leading-relaxed mb-3">{project.description}</p>
                                                                        )}
                                                                        {project.technologies && project.technologies.trim() !== '' && (
                                                                            <div className="mb-2">
                                                                                <span className="bg-purple-200 text-purple-800 text-xs px-2 py-1 rounded-full">
                                                                                    {project.technologies}
                                                                                </span>
                                                                            </div>
                                                                        )}
                                                                        {project.link && project.link.trim() !== '' && (
                                                                            <div>
                                                                                <span className="text-purple-600 text-xs hover:underline">🔗 {project.link}</span>
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </section>
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        {selectedTemplate === 'minimal' && (
                                            <div className="p-10 bg-white font-light" style={{ fontFamily: 'Helvetica Neue, sans-serif' }}>
                                                {/* Sophisticated Minimal Header */}
                                                <div className="text-center mb-12">
                                                    <h1 className="text-5xl font-thin text-gray-900 mb-4 tracking-wide">
                                                        {resumeData.personalInfo.fullName || 'Your Name'}
                                                    </h1>
                                                    <div className="w-16 h-px bg-green-500 mx-auto mb-4"></div>
                                                    <p className="text-gray-600 text-xl font-light">Professional Title</p>
                                                    <div className="flex justify-center items-center space-x-6 text-gray-500 mt-4">
                                                        <span className="text-sm">{resumeData.personalInfo.email || 'email@example.com'}</span>
                                                        <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                                                        <span className="text-sm">{resumeData.personalInfo.phone || '(555) 123-4567'}</span>
                                                        <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                                                        <span className="text-sm">{resumeData.personalInfo.address || 'City, State'}</span>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-12 gap-12">
                                                    <div className="col-span-8 space-y-10">
                                                        {resumeData.personalInfo.summary && (
                                                            <section>
                                                                <h2 className="text-lg font-light text-gray-900 mb-6 tracking-widest uppercase">Summary</h2>
                                                                <div className="w-12 h-px bg-green-500 mb-4"></div>
                                                                <p className="text-gray-700 leading-relaxed text-justify font-light">{resumeData.personalInfo.summary}</p>
                                                            </section>
                                                        )}

                                                        <section>
                                                            <h2 className="text-lg font-light text-gray-900 mb-6 tracking-widest uppercase">Experience</h2>
                                                            <div className="w-12 h-px bg-green-500 mb-6"></div>
                                                            {resumeData.experience && resumeData.experience.length > 0 ? (
                                                                <div className="space-y-8">
                                                                    {resumeData.experience.map((exp: any, index: number) => (
                                                                        <div key={index} className="relative">
                                                                            <div className="flex justify-between items-start mb-3">
                                                                                <div>
                                                                                    <h3 className="text-xl font-light text-gray-900">{exp.title || 'Position Title'}</h3>
                                                                                    <p className="text-green-600 font-medium">{exp.company || 'Company Name'}</p>
                                                                                </div>
                                                                                <span className="text-gray-500 text-sm font-light italic">{exp.duration || 'Duration'}</span>
                                                                            </div>
                                                                            {exp.description && (
                                                                                <div className="text-gray-700 leading-relaxed font-light pl-4 border-l border-gray-200">
                                                                                    {exp.description.split('\n').map((line: string, i: number) => (
                                                                                        <p key={i} className="mb-2">{line}</p>
                                                                                    ))}
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            ) : (
                                                                <div className="text-gray-500 font-light italic">Add your professional experience to highlight your career journey</div>
                                                            )}
                                                        </section>

                                                        {resumeData.projects && resumeData.projects.length > 0 && (
                                                            <section>
                                                                <h2 className="text-lg font-light text-gray-900 mb-6 tracking-widest uppercase">Projects</h2>
                                                                <div className="w-12 h-px bg-green-500 mb-6"></div>
                                                                <div className="space-y-6">
                                                                    {resumeData.projects.map((project: any, index: number) => (
                                                                        <div key={index} className="border-b border-gray-100 pb-6 last:border-b-0">
                                                                            <h3 className="font-medium text-gray-900 mb-2">{project.name || 'Project Name'}</h3>
                                                                            {project.description && (
                                                                                <p className="text-gray-700 font-light leading-relaxed mb-3">{project.description}</p>
                                                                            )}
                                                                            <div className="flex flex-wrap gap-4 text-sm">
                                                                                {project.technologies && project.technologies.trim() !== '' && (
                                                                                    <span className="text-green-600 font-light">Technologies: {project.technologies}</span>
                                                                                )}
                                                                                {project.link && project.link.trim() !== '' && (
                                                                                    <span className="text-gray-500 font-light">{project.link}</span>
                                                                                )}
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </section>
                                                        )}
                                                    </div>

                                                    <div className="col-span-4 space-y-10">
                                                        <section>
                                                            <h2 className="text-lg font-light text-gray-900 mb-6 tracking-widest uppercase">Skills</h2>
                                                            <div className="w-12 h-px bg-green-500 mb-4"></div>
                                                            {resumeData.skills && resumeData.skills.length > 0 ? (
                                                                <div className="space-y-3">
                                                                    {resumeData.skills.map((skill: any, index: number) => (
                                                                        <div key={skill.id || index} className="text-gray-700 font-light">
                                                                            <div className="font-medium">
                                                                                {typeof skill === 'string' ? skill : skill.name || 'Skill'}
                                                                            </div>
                                                                            {typeof skill === 'object' && skill.level && skill.level.trim() !== '' && (
                                                                                <div className="text-green-600 text-sm font-light">{skill.level}</div>
                                                                            )}
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            ) : (
                                                                <div className="text-gray-500 font-light italic">Add your professional skills</div>
                                                            )}
                                                        </section>

                                                        <section>
                                                            <h2 className="text-lg font-light text-gray-900 mb-6 tracking-widest uppercase">Education</h2>
                                                            <div className="w-12 h-px bg-green-500 mb-4"></div>
                                                            {resumeData.education && resumeData.education.length > 0 ? (
                                                                <div className="space-y-6">
                                                                    {resumeData.education.map((edu: any, index: number) => (
                                                                        <div key={index}>
                                                                            <h3 className="font-medium text-gray-900">{edu.degree || 'Degree'}</h3>
                                                                            <p className="text-green-600 font-light">{edu.institution || 'Institution'}</p>
                                                                            <div className="text-gray-500 text-sm font-light mt-1">
                                                                                <span>{edu.year || 'Year'}</span>
                                                                                {edu.gpa && edu.gpa.trim() !== '' && (
                                                                                    <span className="ml-2">• GPA: {edu.gpa}</span>
                                                                                )}
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            ) : (
                                                                <div className="text-gray-500 font-light italic">Add your educational background</div>
                                                            )}
                                                        </section>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {selectedTemplate === 'tech' && (
                                            <div className="bg-white flex h-full min-h-96" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                                                {/* Enhanced Tech Sidebar */}
                                                <div className="w-1/3 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 p-6 text-white relative overflow-hidden">
                                                    {/* Circuit pattern background */}
                                                    <div className="absolute inset-0 opacity-10">
                                                        <div className="absolute top-4 left-4 w-2 h-2 bg-green-400 rounded-full"></div>
                                                        <div className="absolute top-8 right-6 w-1 h-1 bg-blue-400 rounded-full"></div>
                                                        <div className="absolute bottom-12 left-8 w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
                                                        <div className="absolute top-1/3 right-4 w-px h-8 bg-green-400/20"></div>
                                                        <div className="absolute top-1/2 left-2 w-6 h-px bg-blue-400/20"></div>
                                                    </div>

                                                    <div className="relative z-10">
                                                        <div className="text-center mb-8">
                                                            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-blue-500 rounded-lg mx-auto mb-4 flex items-center justify-center shadow-lg">
                                                                <span className="text-white font-bold text-lg">
                                                                    {resumeData.personalInfo.fullName ? resumeData.personalInfo.fullName.split(' ').map(n => n[0]).join('') : 'YN'}
                                                                </span>
                                                            </div>
                                                            <div className="text-green-400 text-sm font-mono mb-1">$ whoami</div>
                                                            <h1 className="text-xl font-bold text-white leading-tight">
                                                                {resumeData.personalInfo.fullName || 'Developer Name'}
                                                            </h1>
                                                        </div>

                                                        <div className="space-y-6">
                                                            <div className="bg-white/5 rounded-lg p-4 backdrop-blur-sm">
                                                                <div className="flex items-center mb-3">
                                                                    <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                                                                    <h3 className="text-green-400 font-bold text-sm uppercase tracking-wider">Contact.init()</h3>
                                                                </div>
                                                                <div className="space-y-2 text-sm font-mono">
                                                                    <div className="text-white/90">
                                                                        <span className="text-blue-300">email:</span> "{resumeData.personalInfo.email || 'dev@example.com'}"
                                                                    </div>
                                                                    <div className="text-white/90">
                                                                        <span className="text-blue-300">phone:</span> "{resumeData.personalInfo.phone || '+1 (555) 123-4567'}"
                                                                    </div>
                                                                    <div className="text-white/90">
                                                                        <span className="text-blue-300">github:</span> "github.com/username"
                                                                    </div>
                                                                    <div className="text-white/90">
                                                                        <span className="text-blue-300">linkedin:</span> "linkedin.com/in/profile"
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div className="bg-white/5 rounded-lg p-4 backdrop-blur-sm">
                                                                <div className="flex items-center mb-3">
                                                                    <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>
                                                                    <h3 className="text-purple-400 font-bold text-sm uppercase tracking-wider">Tech Stack</h3>
                                                                </div>
                                                                {resumeData.skills && resumeData.skills.length > 0 ? (
                                                                    <div className="space-y-2">
                                                                        {resumeData.skills.slice(0, 10).map((skill: any, index: number) => (
                                                                            <div key={skill.id || index} className="flex items-center text-sm">
                                                                                <span className="text-green-400 mr-2 font-mono">{'>'}</span>
                                                                                <span className="text-white/80 font-mono">
                                                                                    {typeof skill === 'string' ? skill : skill.name || 'Technology'}
                                                                                </span>
                                                                                {typeof skill === 'object' && skill.level && (
                                                                                    <div className="ml-auto">
                                                                                        <div className="flex space-x-1">
                                                                                            {[...Array(5)].map((_, i) => (
                                                                                                <div
                                                                                                    key={i}
                                                                                                    className={`w-1 h-1 rounded-full ${i < (skill.level === 'Expert' ? 5 : skill.level === 'Advanced' ? 4 : skill.level === 'Intermediate' ? 3 : 2)
                                                                                                            ? 'bg-green-400'
                                                                                                            : 'bg-white/20'
                                                                                                        }`}
                                                                                                />
                                                                                            ))}
                                                                                        </div>
                                                                                    </div>
                                                                                )}
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                ) : (
                                                                    <div className="text-white/60 text-sm font-mono italic">// Add your tech skills...</div>
                                                                )}
                                                            </div>

                                                            {resumeData.projects && resumeData.projects.length > 0 && (
                                                                <div className="bg-white/5 rounded-lg p-4 backdrop-blur-sm">
                                                                    <div className="flex items-center mb-3">
                                                                        <div className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></div>
                                                                        <h3 className="text-yellow-400 font-bold text-sm uppercase tracking-wider">Projects</h3>
                                                                    </div>
                                                                    <div className="space-y-3">
                                                                        {resumeData.projects.slice(0, 3).map((project: any, index: number) => (
                                                                            <div key={index} className="text-sm">
                                                                                <h4 className="text-white font-semibold">{project.name || 'Project Name'}</h4>
                                                                                {project.technologies && project.technologies.trim() !== '' && (
                                                                                    <div className="text-blue-300 text-xs font-mono mt-1">
                                                                                        [{project.technologies}]
                                                                                    </div>
                                                                                )}
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Enhanced Main Content */}
                                                <div className="flex-1 p-8 bg-gradient-to-br from-gray-50 to-blue-50">
                                                    <div className="border-b-2 border-blue-500 pb-6 mb-8">
                                                        <div className="flex items-center mb-2">
                                                            <span className="text-green-500 font-mono text-lg mr-2">$</span>
                                                            <h1 className="text-4xl font-bold text-gray-900 font-mono">
                                                                {resumeData.personalInfo.fullName || 'Developer.Name'}
                                                            </h1>
                                                        </div>
                                                        <div className="pl-6">
                                                            <p className="text-2xl text-blue-600 font-bold mb-2">Full Stack Developer</p>
                                                            <p className="text-gray-600 font-mono">{resumeData.personalInfo.address || 'Location.City, State'}</p>
                                                            <div className="flex items-center mt-3 text-sm text-gray-500 font-mono">
                                                                <span className="text-green-500 mr-1">*</span>
                                                                <span>Available for remote opportunities</span>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="space-y-8">
                                                        {resumeData.personalInfo.summary && (
                                                            <section className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-blue-500">
                                                                <div className="flex items-center mb-4">
                                                                    <span className="text-blue-500 font-mono mr-2">{'///'}</span>
                                                                    <h2 className="text-xl font-bold text-gray-800 font-mono">About.me</h2>
                                                                </div>
                                                                <p className="text-gray-700 leading-relaxed">{resumeData.personalInfo.summary}</p>
                                                            </section>
                                                        )}

                                                        <section className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-green-500">
                                                            <div className="flex items-center mb-6">
                                                                <span className="text-green-500 font-mono mr-2">{'class'}</span>
                                                                <h2 className="text-xl font-bold text-gray-800 font-mono">Experience { }</h2>
                                                            </div>
                                                            {resumeData.experience && resumeData.experience.length > 0 ? (
                                                                <div className="space-y-6">
                                                                    {resumeData.experience.map((exp: any, index: number) => (
                                                                        <div key={index} className="relative pl-6 border-l-2 border-gray-200 last:border-l-0">
                                                                            <div className="absolute left-0 top-2 w-3 h-3 bg-green-500 rounded-full transform -translate-x-1/2"></div>
                                                                            <div className="bg-gray-50 rounded-lg p-4">
                                                                                <div className="flex justify-between items-start mb-3">
                                                                                    <div>
                                                                                        <h3 className="text-lg font-bold text-gray-900 font-mono">
                                                                                            {exp.title || 'Developer.Position()'}
                                                                                        </h3>
                                                                                        <p className="text-blue-600 font-semibold">{exp.company || 'Tech.Company'}</p>
                                                                                    </div>
                                                                                    <span className="bg-blue-100 text-blue-800 text-sm font-mono px-3 py-1 rounded-full">
                                                                                        {exp.duration || 'Duration'}
                                                                                    </span>
                                                                                </div>
                                                                                {exp.description && (
                                                                                    <div className="text-gray-700 leading-relaxed">
                                                                                        {exp.description.split('\n').map((line: string, i: number) => (
                                                                                            <p key={i} className="mb-2 font-mono text-sm">
                                                                                                <span className="text-green-500 mr-2">{'>'}</span>
                                                                                                {line}
                                                                                            </p>
                                                                                        ))}
                                                                                    </div>
                                                                                )}
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            ) : (
                                                                <div className="text-gray-500 font-mono italic">// Add your development experience...</div>
                                                            )}
                                                        </section>

                                                        <section className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-purple-500">
                                                            <div className="flex items-center mb-6">
                                                                <span className="text-purple-500 font-mono mr-2">{'import'}</span>
                                                                <h2 className="text-xl font-bold text-gray-800 font-mono">Education</h2>
                                                            </div>
                                                            {resumeData.education && resumeData.education.length > 0 ? (
                                                                <div className="space-y-4">
                                                                    {resumeData.education.map((edu: any, index: number) => (
                                                                        <div key={index} className="bg-purple-50 rounded-lg p-4">
                                                                            <h3 className="font-bold text-gray-900 font-mono">
                                                                                {edu.degree || 'Computer.Science.Degree'}
                                                                            </h3>
                                                                            <p className="text-purple-600 font-semibold">{edu.institution || 'University.Name'}</p>
                                                                            <div className="flex items-center text-gray-600 text-sm font-mono mt-2">
                                                                                <span className="text-purple-500 mr-2">$</span>
                                                                                <span>{edu.year || 'Year'}</span>
                                                                                {edu.gpa && edu.gpa.trim() !== '' && (
                                                                                    <>
                                                                                        <span className="mx-2 text-purple-500">|</span>
                                                                                        <span>GPA: {edu.gpa}</span>
                                                                                    </>
                                                                                )}
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            ) : (
                                                                <div className="text-gray-500 font-mono italic">// Add your education...</div>
                                                            )}
                                                        </section>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {selectedTemplate === 'student' && (
                                            <div className="bg-white" style={{ fontFamily: 'Roboto, sans-serif' }}>
                                                {/* Enhanced Student Header */}
                                                <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 relative overflow-hidden">
                                                    {/* Decorative elements */}
                                                    <div className="absolute inset-0">
                                                        <div className="absolute top-4 left-8 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
                                                        <div className="absolute bottom-6 right-12 w-16 h-16 bg-white/5 rounded-full blur-lg"></div>
                                                        <div className="absolute top-8 right-20 w-2 h-2 bg-white/30 rounded-full animate-pulse"></div>
                                                        <div className="absolute bottom-10 left-20 w-1 h-1 bg-white/40 rounded-full"></div>
                                                    </div>

                                                    <div className="relative z-10 p-6">
                                                        <div className="flex items-center justify-between">
                                                            <div className="flex items-center gap-4">
                                                                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
                                                                    <span className="text-white font-bold text-xl">
                                                                        {resumeData.personalInfo.fullName ? resumeData.personalInfo.fullName.split(' ').map(n => n[0]).join('') : 'YN'}
                                                                    </span>
                                                                </div>
                                                                <div>
                                                                    <h1 className="text-3xl font-bold text-white mb-1">
                                                                        {resumeData.personalInfo.fullName || 'Student Name'}
                                                                    </h1>
                                                                    <div className="flex items-center gap-2 text-white/90">
                                                                        <div className="w-2 h-2 bg-yellow-300 rounded-full"></div>
                                                                        <span className="text-lg">Recent Graduate</span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="text-right text-white/90">
                                                                <div className="text-sm mb-1">{resumeData.personalInfo.email || 'student@university.edu'}</div>
                                                                <div className="text-sm">{resumeData.personalInfo.phone || '(555) 123-4567'}</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="p-8">
                                                    {/* Professional Summary */}
                                                    <div className="text-center mb-8 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6">
                                                        <h2 className="text-2xl font-bold text-gray-900 mb-3">
                                                            Computer Science Graduate
                                                        </h2>
                                                        <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mb-4 rounded-full"></div>
                                                        {resumeData.personalInfo.summary ? (
                                                            <p className="text-gray-700 leading-relaxed max-w-3xl mx-auto">
                                                                {resumeData.personalInfo.summary}
                                                            </p>
                                                        ) : (
                                                            <p className="text-gray-700 leading-relaxed max-w-3xl mx-auto">
                                                                Motivated computer science graduate with strong foundation in software development,
                                                                data structures, and modern programming languages. Eager to apply academic knowledge
                                                                and project experience in a dynamic technology environment.
                                                            </p>
                                                        )}
                                                        <div className="flex justify-center items-center gap-4 mt-4 text-sm text-gray-600">
                                                            <span>📍 {resumeData.personalInfo.address || 'Location'}</span>
                                                            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                                                            <span>🔗 LinkedIn Profile</span>
                                                            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                                                            <span>💻 GitHub Portfolio</span>
                                                        </div>
                                                    </div>

                                                    <div className="grid grid-cols-12 gap-8">
                                                        <div className="col-span-5 space-y-8">
                                                            {/* Education Section */}
                                                            <section className="bg-indigo-50 rounded-xl p-6">
                                                                <div className="flex items-center mb-6">
                                                                    <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center mr-3">
                                                                        <span className="text-white text-sm">🎓</span>
                                                                    </div>
                                                                    <h3 className="text-xl font-bold text-indigo-900">Education</h3>
                                                                </div>
                                                                {resumeData.education && resumeData.education.length > 0 ? (
                                                                    <div className="space-y-4">
                                                                        {resumeData.education.map((edu: any, index: number) => (
                                                                            <div key={index} className="bg-white rounded-lg p-4 border-l-4 border-indigo-400">
                                                                                <h4 className="font-bold text-gray-900 mb-2">
                                                                                    {edu.degree || 'Bachelor of Science in Computer Science'}
                                                                                </h4>
                                                                                <p className="text-indigo-600 font-semibold mb-1">
                                                                                    {edu.institution || 'University Name'}
                                                                                </p>
                                                                                <div className="flex justify-between items-center text-sm text-gray-600">
                                                                                    <span>Graduated: {edu.year || '2024'}</span>
                                                                                    {edu.gpa && edu.gpa.trim() !== '' && (
                                                                                        <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full font-medium">
                                                                                            GPA: {edu.gpa}
                                                                                        </span>
                                                                                    )}
                                                                                </div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                ) : (
                                                                    <div className="bg-white rounded-lg p-4 border-l-4 border-indigo-400">
                                                                        <h4 className="font-bold text-gray-900 mb-2">Bachelor of Science in Computer Science</h4>
                                                                        <p className="text-indigo-600 font-semibold mb-1">Your University Name</p>
                                                                        <div className="flex justify-between items-center text-sm text-gray-600">
                                                                            <span>Graduated: 2024</span>
                                                                            <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full font-medium">GPA: 3.8</span>
                                                                        </div>
                                                                    </div>
                                                                )}
                                                            </section>

                                                            {/* Technical Skills */}
                                                            <section className="bg-purple-50 rounded-xl p-6">
                                                                <div className="flex items-center mb-6">
                                                                    <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center mr-3">
                                                                        <span className="text-white text-sm">🛠️</span>
                                                                    </div>
                                                                    <h3 className="text-xl font-bold text-purple-900">Technical Skills</h3>
                                                                </div>
                                                                {resumeData.skills && resumeData.skills.length > 0 ? (
                                                                    <div className="space-y-4">
                                                                        <div className="flex flex-wrap gap-2">
                                                                            {resumeData.skills.map((skill: any, index: number) => (
                                                                                <span key={skill.id || index} className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-2 rounded-full text-sm font-medium shadow-sm">
                                                                                    {typeof skill === 'string' ? skill : skill.name || 'Skill'}
                                                                                </span>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                ) : (
                                                                    <div className="space-y-3">
                                                                        <div className="flex flex-wrap gap-2">
                                                                            <span className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-3 py-2 rounded-full text-sm font-medium">Java</span>
                                                                            <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-2 rounded-full text-sm font-medium">Python</span>
                                                                            <span className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-2 rounded-full text-sm font-medium">JavaScript</span>
                                                                            <span className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-3 py-2 rounded-full text-sm font-medium">React</span>
                                                                            <span className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-3 py-2 rounded-full text-sm font-medium">SQL</span>
                                                                            <span className="bg-gradient-to-r from-gray-600 to-gray-700 text-white px-3 py-2 rounded-full text-sm font-medium">Git</span>
                                                                        </div>
                                                                    </div>
                                                                )}
                                                            </section>

                                                            {/* Experience Section */}
                                                            {resumeData.experience && resumeData.experience.length > 0 && (
                                                                <section className="bg-pink-50 rounded-xl p-6">
                                                                    <div className="flex items-center mb-6">
                                                                        <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center mr-3">
                                                                            <span className="text-white text-sm">💼</span>
                                                                        </div>
                                                                        <h3 className="text-xl font-bold text-pink-900">Experience</h3>
                                                                    </div>
                                                                    <div className="space-y-4">
                                                                        {resumeData.experience.map((exp: any, index: number) => (
                                                                            <div key={index} className="bg-white rounded-lg p-4 border-l-4 border-pink-400">
                                                                                <h4 className="font-bold text-gray-900">{exp.title || 'Internship Position'}</h4>
                                                                                <p className="text-pink-600 font-semibold">{exp.company || 'Company Name'}</p>
                                                                                <p className="text-gray-600 text-sm mb-2">{exp.duration || 'Duration'}</p>
                                                                                {exp.description && (
                                                                                    <p className="text-gray-700 text-sm leading-relaxed">{exp.description}</p>
                                                                                )}
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </section>
                                                            )}
                                                        </div>

                                                        <div className="col-span-7 space-y-8">
                                                            {/* Academic Projects */}
                                                            <section className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6">
                                                                <div className="flex items-center mb-6">
                                                                    <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center mr-3">
                                                                        <span className="text-white text-sm">💡</span>
                                                                    </div>
                                                                    <h3 className="text-xl font-bold text-cyan-900">Academic Projects</h3>
                                                                </div>
                                                                {resumeData.projects && resumeData.projects.length > 0 ? (
                                                                    <div className="grid grid-cols-1 gap-4">
                                                                        {resumeData.projects.map((project: any, index: number) => (
                                                                            <div key={index} className="bg-white rounded-lg p-5 shadow-sm border border-cyan-100">
                                                                                <div className="flex justify-between items-start mb-3">
                                                                                    <h4 className="font-bold text-gray-900 text-lg">
                                                                                        {project.name || 'Academic Project'}
                                                                                    </h4>
                                                                                    {project.link && project.link.trim() !== '' && (
                                                                                        <a href={project.link} className="text-cyan-600 hover:text-cyan-800 text-sm">
                                                                                            🔗 View Project
                                                                                        </a>
                                                                                    )}
                                                                                </div>
                                                                                {project.description && (
                                                                                    <p className="text-gray-700 leading-relaxed mb-4">{project.description}</p>
                                                                                )}
                                                                                {project.technologies && project.technologies.trim() !== '' && (
                                                                                    <div className="flex flex-wrap gap-2">
                                                                                        {project.technologies.split(',').map((tech: string, i: number) => (
                                                                                            <span key={i} className="bg-cyan-100 text-cyan-800 px-2 py-1 rounded text-xs font-medium">
                                                                                                {tech.trim()}
                                                                                            </span>
                                                                                        ))}
                                                                                    </div>
                                                                                )}
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                ) : (
                                                                    <div className="grid grid-cols-1 gap-4">
                                                                        <div className="bg-white rounded-lg p-5 shadow-sm border border-cyan-100">
                                                                            <h4 className="font-bold text-gray-900 text-lg mb-3">E-Commerce Web Application</h4>
                                                                            <p className="text-gray-700 leading-relaxed mb-4">
                                                                                Developed a full-stack e-commerce platform with user authentication,
                                                                                product catalog, shopping cart, and payment integration.
                                                                            </p>
                                                                            <div className="flex flex-wrap gap-2">
                                                                                <span className="bg-cyan-100 text-cyan-800 px-2 py-1 rounded text-xs font-medium">React</span>
                                                                                <span className="bg-cyan-100 text-cyan-800 px-2 py-1 rounded text-xs font-medium">Node.js</span>
                                                                                <span className="bg-cyan-100 text-cyan-800 px-2 py-1 rounded text-xs font-medium">MongoDB</span>
                                                                            </div>
                                                                        </div>
                                                                        <div className="bg-white rounded-lg p-5 shadow-sm border border-cyan-100">
                                                                            <h4 className="font-bold text-gray-900 text-lg mb-3">Data Analysis Dashboard</h4>
                                                                            <p className="text-gray-700 leading-relaxed mb-4">
                                                                                Created an interactive dashboard for analyzing and visualizing large datasets
                                                                                with real-time charts and filtering capabilities.
                                                                            </p>
                                                                            <div className="flex flex-wrap gap-2">
                                                                                <span className="bg-cyan-100 text-cyan-800 px-2 py-1 rounded text-xs font-medium">Python</span>
                                                                                <span className="bg-cyan-100 text-cyan-800 px-2 py-1 rounded text-xs font-medium">Pandas</span>
                                                                                <span className="bg-cyan-100 text-cyan-800 px-2 py-1 rounded text-xs font-medium">Plotly</span>
                                                                            </div>
                                                                        </div>
                                                                        <div className="bg-white rounded-lg p-5 shadow-sm border border-cyan-100">
                                                                            <h4 className="font-bold text-gray-900 text-lg mb-3">Mobile Game Development</h4>
                                                                            <p className="text-gray-700 leading-relaxed mb-4">
                                                                                Designed and developed a mobile puzzle game with engaging gameplay mechanics,
                                                                                level progression, and local score tracking.
                                                                            </p>
                                                                            <div className="flex flex-wrap gap-2">
                                                                                <span className="bg-cyan-100 text-cyan-800 px-2 py-1 rounded text-xs font-medium">Unity</span>
                                                                                <span className="bg-cyan-100 text-cyan-800 px-2 py-1 rounded text-xs font-medium">C#</span>
                                                                                <span className="bg-cyan-100 text-cyan-800 px-2 py-1 rounded text-xs font-medium">Android</span>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                )}
                                                            </section>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {selectedTemplate === 'sales' && (
                                            <div className="bg-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                                                {/* Enhanced Sales Header */}
                                                <div className="bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 relative overflow-hidden">
                                                    {/* Dynamic background elements */}
                                                    <div className="absolute inset-0">
                                                        <div className="absolute top-4 right-8 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                                                        <div className="absolute bottom-6 left-12 w-16 h-16 bg-yellow-300/20 rounded-full blur-xl"></div>
                                                        <div className="absolute top-8 left-1/3 w-1 h-8 bg-white/20 rotate-45"></div>
                                                        <div className="absolute bottom-8 right-1/4 w-2 h-2 bg-yellow-300 rounded-full animate-pulse"></div>
                                                    </div>

                                                    <div className="relative z-10 p-6">
                                                        <div className="flex items-center justify-between">
                                                            <div className="flex items-center gap-4">
                                                                <div className="w-16 h-16 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
                                                                    <span className="text-white font-bold text-xl">
                                                                        {resumeData.personalInfo.fullName ? resumeData.personalInfo.fullName.split(' ').map(n => n[0]).join('') : 'YN'}
                                                                    </span>
                                                                </div>
                                                                <div>
                                                                    <h1 className="text-3xl font-bold text-white mb-1">
                                                                        {resumeData.personalInfo.fullName || 'Sales Professional'}
                                                                    </h1>
                                                                    <p className="text-green-100 text-lg font-semibold">Sales Director & Revenue Growth Specialist</p>
                                                                </div>
                                                            </div>
                                                            <div className="flex gap-3">
                                                                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/30">
                                                                    <div className="text-yellow-300 font-bold text-lg">150%</div>
                                                                    <div className="text-white/90 text-xs">Target Achieved</div>
                                                                </div>
                                                                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/30">
                                                                    <div className="text-yellow-300 font-bold text-lg">$2.5M</div>
                                                                    <div className="text-white/90 text-xs">Revenue Generated</div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="p-8 bg-gradient-to-br from-gray-50 to-green-50">
                                                    <div className="grid grid-cols-12 gap-8">
                                                        <div className="col-span-8 space-y-8">
                                                            {/* Professional Summary */}
                                                            {resumeData.personalInfo.summary && (
                                                                <section className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-emerald-500">
                                                                    <h3 className="text-xl font-bold text-emerald-600 mb-4 flex items-center">
                                                                        <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></span>
                                                                        PROFESSIONAL SUMMARY
                                                                    </h3>
                                                                    <p className="text-gray-700 leading-relaxed">{resumeData.personalInfo.summary}</p>
                                                                </section>
                                                            )}

                                                            {/* Sales Experience */}
                                                            <section className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-green-500">
                                                                <h3 className="text-xl font-bold text-green-600 mb-6 flex items-center">
                                                                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                                                                    SALES EXPERIENCE
                                                                </h3>
                                                                {resumeData.experience && resumeData.experience.length > 0 ? (
                                                                    <div className="space-y-6">
                                                                        {resumeData.experience.map((exp: any, index: number) => (
                                                                            <div key={index} className="relative pl-6 border-l-2 border-emerald-200 last:border-l-0">
                                                                                <div className="absolute left-0 top-2 w-3 h-3 bg-emerald-500 rounded-full transform -translate-x-1/2"></div>
                                                                                <div className="bg-emerald-50 rounded-lg p-4">
                                                                                    <div className="flex justify-between items-start mb-3">
                                                                                        <div>
                                                                                            <h4 className="text-lg font-bold text-gray-900">
                                                                                                {exp.title || 'Sales Director'}
                                                                                            </h4>
                                                                                            <p className="text-emerald-600 font-semibold text-lg">
                                                                                                {exp.company || 'Enterprise Solutions Inc.'}
                                                                                            </p>
                                                                                        </div>
                                                                                        <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-semibold">
                                                                                            {exp.duration || '2020 - Present'}
                                                                                        </span>
                                                                                    </div>
                                                                                    {exp.description && (
                                                                                        <div className="text-gray-700 leading-relaxed">
                                                                                            {exp.description.split('\n').map((line: string, i: number) => (
                                                                                                <div key={i} className="mb-2 flex items-start">
                                                                                                    <span className="text-emerald-500 mr-2 mt-1">•</span>
                                                                                                    <span>{line}</span>
                                                                                                </div>
                                                                                            ))}
                                                                                        </div>
                                                                                    )}
                                                                                </div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                ) : (
                                                                    <div className="text-gray-500 italic">Add your sales experience to showcase your achievements...</div>
                                                                )}
                                                            </section>

                                                            {/* Performance Metrics Dashboard */}
                                                            <section className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl p-6 text-white">
                                                                <h3 className="text-xl font-bold mb-6 flex items-center">
                                                                    <span className="w-2 h-2 bg-yellow-300 rounded-full mr-3"></span>
                                                                    PERFORMANCE METRICS
                                                                </h3>
                                                                <div className="grid grid-cols-4 gap-4">
                                                                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                                                                        <div className="text-3xl font-bold text-yellow-300 mb-2">150%</div>
                                                                        <div className="text-white/90 text-sm">Target Achievement</div>
                                                                    </div>
                                                                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                                                                        <div className="text-3xl font-bold text-yellow-300 mb-2">98%</div>
                                                                        <div className="text-white/90 text-sm">Client Retention</div>
                                                                    </div>
                                                                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                                                                        <div className="text-3xl font-bold text-yellow-300 mb-2">25+</div>
                                                                        <div className="text-white/90 text-sm">New Clients</div>
                                                                    </div>
                                                                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                                                                        <div className="text-3xl font-bold text-yellow-300 mb-2">$2.5M</div>
                                                                        <div className="text-white/90 text-sm">Revenue</div>
                                                                    </div>
                                                                </div>
                                                            </section>
                                                        </div>

                                                        <div className="col-span-4 space-y-6">
                                                            {/* Contact Information */}
                                                            <section className="bg-white rounded-xl p-6 shadow-sm">
                                                                <h3 className="text-lg font-bold text-emerald-600 mb-4 flex items-center">
                                                                    <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></span>
                                                                    CONTACT
                                                                </h3>
                                                                <div className="space-y-3">
                                                                    <div className="flex items-center">
                                                                        <span className="text-emerald-500 mr-3">📧</span>
                                                                        <span className="text-gray-700">{resumeData.personalInfo.email || 'sales@company.com'}</span>
                                                                    </div>
                                                                    <div className="flex items-center">
                                                                        <span className="text-emerald-500 mr-3">📱</span>
                                                                        <span className="text-gray-700">{resumeData.personalInfo.phone || '(555) 123-4567'}</span>
                                                                    </div>
                                                                    <div className="flex items-center">
                                                                        <span className="text-emerald-500 mr-3">📍</span>
                                                                        <span className="text-gray-700">{resumeData.personalInfo.address || 'City, State'}</span>
                                                                    </div>
                                                                    <div className="flex items-center">
                                                                        <span className="text-emerald-500 mr-3">💼</span>
                                                                        <span className="text-gray-700">LinkedIn Profile</span>
                                                                    </div>
                                                                </div>
                                                            </section>

                                                            {/* Core Sales Skills */}
                                                            <section className="bg-white rounded-xl p-6 shadow-sm">
                                                                <h3 className="text-lg font-bold text-green-600 mb-4 flex items-center">
                                                                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                                                                    CORE SALES SKILLS
                                                                </h3>
                                                                {resumeData.skills && resumeData.skills.length > 0 ? (
                                                                    <div className="space-y-3">
                                                                        {resumeData.skills.map((skill: any, index: number) => (
                                                                            <div key={skill.id || index} className="flex items-center justify-between">
                                                                                <span className="text-gray-700 font-medium">
                                                                                    {typeof skill === 'string' ? skill : skill.name || 'Sales Skill'}
                                                                                </span>
                                                                                <div className="flex space-x-1">
                                                                                    {[...Array(5)].map((_, i) => (
                                                                                        <div
                                                                                            key={i}
                                                                                            className={`w-2 h-2 rounded-full ${i < 4 ? 'bg-emerald-500' : 'bg-gray-200'
                                                                                                }`}
                                                                                        />
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                ) : (
                                                                    <div className="space-y-3">
                                                                        <div className="flex items-center justify-between">
                                                                            <span className="text-gray-700 font-medium">CRM Management</span>
                                                                            <div className="flex space-x-1">
                                                                                {[...Array(5)].map((_, i) => (
                                                                                    <div key={i} className="w-2 h-2 rounded-full bg-emerald-500" />
                                                                                ))}
                                                                            </div>
                                                                        </div>
                                                                        <div className="flex items-center justify-between">
                                                                            <span className="text-gray-700 font-medium">Team Leadership</span>
                                                                            <div className="flex space-x-1">
                                                                                {[...Array(5)].map((_, i) => (
                                                                                    <div key={i} className={`w-2 h-2 rounded-full ${i < 4 ? 'bg-emerald-500' : 'bg-gray-200'}`} />
                                                                                ))}
                                                                            </div>
                                                                        </div>
                                                                        <div className="flex items-center justify-between">
                                                                            <span className="text-gray-700 font-medium">Negotiation</span>
                                                                            <div className="flex space-x-1">
                                                                                {[...Array(5)].map((_, i) => (
                                                                                    <div key={i} className="w-2 h-2 rounded-full bg-emerald-500" />
                                                                                ))}
                                                                            </div>
                                                                        </div>
                                                                        <div className="flex items-center justify-between">
                                                                            <span className="text-gray-700 font-medium">Strategic Planning</span>
                                                                            <div className="flex space-x-1">
                                                                                {[...Array(5)].map((_, i) => (
                                                                                    <div key={i} className={`w-2 h-2 rounded-full ${i < 4 ? 'bg-emerald-500' : 'bg-gray-200'}`} />
                                                                                ))}
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                )}
                                                            </section>

                                                            {/* Education */}
                                                            <section className="bg-white rounded-xl p-6 shadow-sm">
                                                                <h3 className="text-lg font-bold text-teal-600 mb-4 flex items-center">
                                                                    <span className="w-2 h-2 bg-teal-500 rounded-full mr-3"></span>
                                                                    EDUCATION
                                                                </h3>
                                                                {resumeData.education && resumeData.education.length > 0 ? (
                                                                    <div className="space-y-4">
                                                                        {resumeData.education.map((edu: any, index: number) => (
                                                                            <div key={index} className="bg-teal-50 rounded-lg p-4">
                                                                                <h4 className="font-bold text-gray-900">
                                                                                    {edu.degree || 'Bachelor of Business Administration'}
                                                                                </h4>
                                                                                <p className="text-teal-600 font-semibold">{edu.institution || 'Business University'}</p>
                                                                                <div className="flex justify-between text-sm text-gray-600 mt-2">
                                                                                    <span>{edu.year || 'Graduation Year'}</span>
                                                                                    {edu.gpa && edu.gpa.trim() !== '' && (
                                                                                        <span className="font-semibold">GPA: {edu.gpa}</span>
                                                                                    )}
                                                                                </div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                ) : (
                                                                    <div className="bg-teal-50 rounded-lg p-4">
                                                                        <h4 className="font-bold text-gray-900">Bachelor of Business Administration</h4>
                                                                        <p className="text-teal-600 font-semibold">Business University</p>
                                                                        <div className="text-sm text-gray-600 mt-2">Graduation Year</div>
                                                                    </div>
                                                                )}
                                                            </section>

                                                            {/* Certifications */}
                                                            <section className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6">
                                                                <h3 className="text-lg font-bold text-green-600 mb-4 flex items-center">
                                                                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                                                                    CERTIFICATIONS
                                                                </h3>
                                                                <div className="space-y-2">
                                                                    <div className="flex items-center">
                                                                        <span className="text-green-500 mr-2">🏆</span>
                                                                        <span className="text-gray-700 text-sm">Certified Sales Professional (CSP)</span>
                                                                    </div>
                                                                    <div className="flex items-center">
                                                                        <span className="text-green-500 mr-2">🏆</span>
                                                                        <span className="text-gray-700 text-sm">Salesforce Certified Administrator</span>
                                                                    </div>
                                                                    <div className="flex items-center">
                                                                        <span className="text-green-500 mr-2">🏆</span>
                                                                        <span className="text-gray-700 text-sm">Strategic Sales Management</span>
                                                                    </div>
                                                                </div>
                                                            </section>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {selectedTemplate === 'marketing' && (
                                            <div className="bg-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
                                                {/* Enhanced Marketing Header */}
                                                <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-orange-500 relative overflow-hidden">
                                                    {/* Creative background elements */}
                                                    <div className="absolute inset-0">
                                                        <div className="absolute top-6 left-8 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
                                                        <div className="absolute bottom-4 right-16 w-20 h-20 bg-yellow-300/20 rounded-full blur-2xl"></div>
                                                        <div className="absolute top-1/2 left-1/4 w-4 h-4 bg-white/30 rounded-full animate-pulse"></div>
                                                        <div className="absolute top-8 right-8 w-2 h-8 bg-white/20 rotate-45"></div>
                                                        <div className="absolute bottom-8 left-16 w-8 h-2 bg-white/20 rotate-12"></div>
                                                    </div>

                                                    <div className="relative z-10 p-8">
                                                        <div className="flex items-center justify-between">
                                                            <div>
                                                                <div className="text-white/80 text-sm font-medium mb-2 tracking-widest uppercase">Creative Portfolio</div>
                                                                <h1 className="text-4xl font-bold text-white mb-2">
                                                                    {resumeData.personalInfo.fullName || 'Marketing Professional'}
                                                                </h1>
                                                                <p className="text-pink-100 text-xl font-semibold mb-4">Digital Marketing Strategist & Brand Creator</p>
                                                                <div className="flex items-center gap-6 text-white/90 text-sm">
                                                                    <span className="flex items-center gap-2">
                                                                        <span>📧</span> {resumeData.personalInfo.email || 'creative@brand.com'}
                                                                    </span>
                                                                    <span className="flex items-center gap-2">
                                                                        <span>📱</span> {resumeData.personalInfo.phone || '(555) 123-4567'}
                                                                    </span>
                                                                    <span className="flex items-center gap-2">
                                                                        <span>🌐</span> portfolio.website.com
                                                                    </span>
                                                                </div>
                                                            </div>
                                                            <div className="text-right">
                                                                <div className="flex gap-2 mb-4">
                                                                    <div className="w-3 h-3 bg-white/90 rounded-full animate-pulse"></div>
                                                                    <div className="w-3 h-3 bg-white/70 rounded-full"></div>
                                                                    <div className="w-3 h-3 bg-white/50 rounded-full"></div>
                                                                </div>
                                                                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/30">
                                                                    <div className="text-yellow-300 font-bold text-lg">300%</div>
                                                                    <div className="text-white/90 text-xs">ROI Increase</div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="p-8 bg-gradient-to-br from-pink-50 via-rose-50 to-orange-50">
                                                    <div className="grid grid-cols-12 gap-8">
                                                        <div className="col-span-8 space-y-8">
                                                            {/* Creative Vision */}
                                                            {resumeData.personalInfo.summary && (
                                                                <section className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-pink-500">
                                                                    <h3 className="text-xl font-bold text-pink-600 mb-4 flex items-center">
                                                                        <span className="w-2 h-2 bg-pink-500 rounded-full mr-3"></span>
                                                                        CREATIVE VISION
                                                                    </h3>
                                                                    <p className="text-gray-700 leading-relaxed">{resumeData.personalInfo.summary}</p>
                                                                </section>
                                                            )}

                                                            {/* Marketing Experience */}
                                                            <section className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-rose-500">
                                                                <h3 className="text-xl font-bold text-rose-600 mb-6 flex items-center">
                                                                    <span className="w-2 h-2 bg-rose-500 rounded-full mr-3"></span>
                                                                    MARKETING EXPERIENCE
                                                                </h3>
                                                                {resumeData.experience && resumeData.experience.length > 0 ? (
                                                                    <div className="space-y-6">
                                                                        {resumeData.experience.map((exp: any, index: number) => (
                                                                            <div key={index} className="relative pl-6 border-l-2 border-pink-200 last:border-l-0">
                                                                                <div className="absolute left-0 top-2 w-3 h-3 bg-pink-500 rounded-full transform -translate-x-1/2"></div>
                                                                                <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg p-4">
                                                                                    <div className="flex justify-between items-start mb-3">
                                                                                        <div>
                                                                                            <h4 className="text-lg font-bold text-gray-900">
                                                                                                {exp.title || 'Digital Marketing Manager'}
                                                                                            </h4>
                                                                                            <p className="text-pink-600 font-semibold text-lg">
                                                                                                {exp.company || 'Creative Agency Inc.'}
                                                                                            </p>
                                                                                        </div>
                                                                                        <span className="bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-sm font-semibold">
                                                                                            {exp.duration || '2020 - Present'}
                                                                                        </span>
                                                                                    </div>
                                                                                    {exp.description && (
                                                                                        <div className="text-gray-700 leading-relaxed">
                                                                                            {exp.description.split('\n').map((line: string, i: number) => (
                                                                                                <div key={i} className="mb-2 flex items-start">
                                                                                                    <span className="text-pink-500 mr-2 mt-1">✨</span>
                                                                                                    <span>{line}</span>
                                                                                                </div>
                                                                                            ))}
                                                                                        </div>
                                                                                    )}
                                                                                </div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                ) : (
                                                                    <div className="text-gray-500 italic">Add your marketing experience to showcase your creative campaigns...</div>
                                                                )}
                                                            </section>

                                                            {/* Campaign Highlights */}
                                                            <section className="bg-gradient-to-r from-pink-500 to-orange-500 rounded-xl p-6 text-white">
                                                                <h3 className="text-xl font-bold mb-6 flex items-center">
                                                                    <span className="w-2 h-2 bg-yellow-300 rounded-full mr-3"></span>
                                                                    CAMPAIGN HIGHLIGHTS
                                                                </h3>
                                                                <div className="grid grid-cols-3 gap-4">
                                                                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                                                                        <div className="text-3xl font-bold text-yellow-300 mb-2">300%</div>
                                                                        <div className="text-white/90 text-sm">ROI Increase</div>
                                                                    </div>
                                                                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                                                                        <div className="text-3xl font-bold text-yellow-300 mb-2">2.5M</div>
                                                                        <div className="text-white/90 text-sm">Impressions</div>
                                                                    </div>
                                                                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                                                                        <div className="text-3xl font-bold text-yellow-300 mb-2">150%</div>
                                                                        <div className="text-white/90 text-sm">Engagement</div>
                                                                    </div>
                                                                </div>
                                                                <div className="grid grid-cols-2 gap-4 mt-4">
                                                                    <div className="bg-white/15 backdrop-blur-sm rounded-lg p-3 text-center">
                                                                        <div className="text-yellow-300 font-bold text-sm">Brand Launch Campaign</div>
                                                                        <div className="text-white/80 text-xs">Award-Winning Creative</div>
                                                                    </div>
                                                                    <div className="bg-white/15 backdrop-blur-sm rounded-lg p-3 text-center">
                                                                        <div className="text-yellow-300 font-bold text-sm">Social Media Growth</div>
                                                                        <div className="text-white/80 text-xs">Viral Success</div>
                                                                    </div>
                                                                </div>
                                                            </section>

                                                            {/* Projects Portfolio */}
                                                            {resumeData.projects && resumeData.projects.length > 0 && (
                                                                <section className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-orange-500">
                                                                    <h3 className="text-xl font-bold text-orange-600 mb-6 flex items-center">
                                                                        <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                                                                        CREATIVE PROJECTS
                                                                    </h3>
                                                                    <div className="grid grid-cols-2 gap-4">
                                                                        {resumeData.projects.map((project: any, index: number) => (
                                                                            <div key={index} className="bg-gradient-to-br from-orange-50 to-pink-50 rounded-lg p-4 border border-orange-100">
                                                                                <h4 className="font-bold text-gray-900 mb-2">
                                                                                    {project.name || 'Creative Campaign'}
                                                                                </h4>
                                                                                {project.description && (
                                                                                    <p className="text-gray-700 text-sm leading-relaxed mb-3">{project.description}</p>
                                                                                )}
                                                                                {project.technologies && project.technologies.trim() !== '' && (
                                                                                    <div className="flex flex-wrap gap-1">
                                                                                        {project.technologies.split(',').slice(0, 3).map((tech: string, i: number) => (
                                                                                            <span key={i} className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs font-medium">
                                                                                                {tech.trim()}
                                                                                            </span>
                                                                                        ))}
                                                                                    </div>
                                                                                )}
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </section>
                                                            )}
                                                        </div>

                                                        <div className="col-span-4 space-y-6">
                                                            {/* Marketing Skills */}
                                                            <section className="bg-white rounded-xl p-6 shadow-sm">
                                                                <h3 className="text-lg font-bold text-pink-600 mb-4 flex items-center">
                                                                    <span className="w-2 h-2 bg-pink-500 rounded-full mr-3"></span>
                                                                    MARKETING SKILLS
                                                                </h3>
                                                                {resumeData.skills && resumeData.skills.length > 0 ? (
                                                                    <div className="space-y-3">
                                                                        {resumeData.skills.map((skill: any, index: number) => (
                                                                            <div key={skill.id || index} className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg p-3">
                                                                                <div className="flex items-center justify-between">
                                                                                    <span className="text-gray-700 font-medium">
                                                                                        {typeof skill === 'string' ? skill : skill.name || 'Marketing Skill'}
                                                                                    </span>
                                                                                    <div className="flex space-x-1">
                                                                                        {[...Array(5)].map((_, i) => (
                                                                                            <div
                                                                                                key={i}
                                                                                                className={`w-2 h-2 rounded-full ${i < 4 ? 'bg-pink-500' : 'bg-gray-200'
                                                                                                    }`}
                                                                                            />
                                                                                        ))}
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                ) : (
                                                                    <div className="space-y-3">
                                                                        <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg p-3">
                                                                            <div className="flex items-center justify-between">
                                                                                <span className="text-gray-700 font-medium">Social Media Strategy</span>
                                                                                <div className="flex space-x-1">
                                                                                    {[...Array(5)].map((_, i) => (
                                                                                        <div key={i} className="w-2 h-2 rounded-full bg-pink-500" />
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg p-3">
                                                                            <div className="flex items-center justify-between">
                                                                                <span className="text-gray-700 font-medium">Content Creation</span>
                                                                                <div className="flex space-x-1">
                                                                                    {[...Array(5)].map((_, i) => (
                                                                                        <div key={i} className={`w-2 h-2 rounded-full ${i < 4 ? 'bg-pink-500' : 'bg-gray-200'}`} />
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg p-3">
                                                                            <div className="flex items-center justify-between">
                                                                                <span className="text-gray-700 font-medium">Google Analytics</span>
                                                                                <div className="flex space-x-1">
                                                                                    {[...Array(5)].map((_, i) => (
                                                                                        <div key={i} className="w-2 h-2 rounded-full bg-pink-500" />
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg p-3">
                                                                            <div className="flex items-center justify-between">
                                                                                <span className="text-gray-700 font-medium">Brand Development</span>
                                                                                <div className="flex space-x-1">
                                                                                    {[...Array(5)].map((_, i) => (
                                                                                        <div key={i} className={`w-2 h-2 rounded-full ${i < 4 ? 'bg-pink-500' : 'bg-gray-200'}`} />
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                )}
                                                            </section>

                                                            {/* Tools & Platforms */}
                                                            <section className="bg-gradient-to-br from-rose-50 to-orange-50 rounded-xl p-6">
                                                                <h3 className="text-lg font-bold text-rose-600 mb-4 flex items-center">
                                                                    <span className="w-2 h-2 bg-rose-500 rounded-full mr-3"></span>
                                                                    TOOLS & PLATFORMS
                                                                </h3>
                                                                <div className="grid grid-cols-2 gap-2">
                                                                    <div className="bg-white rounded-lg p-2 text-center shadow-sm">
                                                                        <div className="text-xs font-semibold text-gray-700">Adobe Creative</div>
                                                                    </div>
                                                                    <div className="bg-white rounded-lg p-2 text-center shadow-sm">
                                                                        <div className="text-xs font-semibold text-gray-700">Canva Pro</div>
                                                                    </div>
                                                                    <div className="bg-white rounded-lg p-2 text-center shadow-sm">
                                                                        <div className="text-xs font-semibold text-gray-700">Hootsuite</div>
                                                                    </div>
                                                                    <div className="bg-white rounded-lg p-2 text-center shadow-sm">
                                                                        <div className="text-xs font-semibold text-gray-700">Mailchimp</div>
                                                                    </div>
                                                                    <div className="bg-white rounded-lg p-2 text-center shadow-sm">
                                                                        <div className="text-xs font-semibold text-gray-700">Google Ads</div>
                                                                    </div>
                                                                    <div className="bg-white rounded-lg p-2 text-center shadow-sm">
                                                                        <div className="text-xs font-semibold text-gray-700">Facebook Ads</div>
                                                                    </div>
                                                                </div>
                                                            </section>

                                                            {/* Education */}
                                                            <section className="bg-white rounded-xl p-6 shadow-sm">
                                                                <h3 className="text-lg font-bold text-orange-600 mb-4 flex items-center">
                                                                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                                                                    EDUCATION
                                                                </h3>
                                                                {resumeData.education && resumeData.education.length > 0 ? (
                                                                    <div className="space-y-4">
                                                                        {resumeData.education.map((edu: any, index: number) => (
                                                                            <div key={index} className="bg-orange-50 rounded-lg p-4">
                                                                                <h4 className="font-bold text-gray-900">
                                                                                    {edu.degree || 'Bachelor of Marketing'}
                                                                                </h4>
                                                                                <p className="text-orange-600 font-semibold">{edu.institution || 'Marketing University'}</p>
                                                                                <div className="flex justify-between text-sm text-gray-600 mt-2">
                                                                                    <span>{edu.year || 'Graduation Year'}</span>
                                                                                    {edu.gpa && edu.gpa.trim() !== '' && (
                                                                                        <span className="font-semibold">GPA: {edu.gpa}</span>
                                                                                    )}
                                                                                </div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                ) : (
                                                                    <div className="bg-orange-50 rounded-lg p-4">
                                                                        <h4 className="font-bold text-gray-900">Bachelor of Marketing</h4>
                                                                        <p className="text-orange-600 font-semibold">Creative Arts University</p>
                                                                        <div className="text-sm text-gray-600 mt-2">Graduation Year</div>
                                                                    </div>
                                                                )}
                                                            </section>

                                                            {/* Certifications */}
                                                            <section className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-6">
                                                                <h3 className="text-lg font-bold text-pink-600 mb-4 flex items-center">
                                                                    <span className="w-2 h-2 bg-pink-500 rounded-full mr-3"></span>
                                                                    CERTIFICATIONS
                                                                </h3>
                                                                <div className="space-y-2">
                                                                    <div className="flex items-center">
                                                                        <span className="text-pink-500 mr-2">🏆</span>
                                                                        <span className="text-gray-700 text-sm">Google Ads Certified</span>
                                                                    </div>
                                                                    <div className="flex items-center">
                                                                        <span className="text-pink-500 mr-2">🏆</span>
                                                                        <span className="text-gray-700 text-sm">Facebook Blueprint</span>
                                                                    </div>
                                                                    <div className="flex items-center">
                                                                        <span className="text-pink-500 mr-2">🏆</span>
                                                                        <span className="text-gray-700 text-sm">HubSpot Content Marketing</span>
                                                                    </div>
                                                                </div>
                                                            </section>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {selectedTemplate === 'executive' && (
                                            <div className="bg-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                                                {/* Enhanced Executive Header */}
                                                <div className="bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 relative overflow-hidden">
                                                    {/* Executive background elements */}
                                                    <div className="absolute inset-0">
                                                        <div className="absolute top-8 right-12 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
                                                        <div className="absolute bottom-6 left-16 w-24 h-24 bg-gold-300/10 rounded-full blur-2xl"></div>
                                                        <div className="absolute top-1/2 left-1/3 w-2 h-16 bg-white/10 rotate-45"></div>
                                                        <div className="absolute bottom-8 right-1/4 w-16 h-2 bg-white/10 rotate-12"></div>
                                                    </div>

                                                    <div className="relative z-10 p-8">
                                                        <div className="flex items-center gap-6">
                                                            <div className="w-24 h-24 bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30">
                                                                <div className="w-20 h-20 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-full flex items-center justify-center shadow-lg">
                                                                    <span className="text-gray-900 font-bold text-2xl">
                                                                        {resumeData.personalInfo.fullName ? resumeData.personalInfo.fullName.split(' ').map(n => n[0]).join('') : 'YN'}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                            <div className="flex-1">
                                                                <div className="text-amber-300 text-sm font-medium mb-2 tracking-widest uppercase">Executive Leadership</div>
                                                                <h1 className="text-4xl font-bold text-white mb-2 leading-tight">
                                                                    {resumeData.personalInfo.fullName || 'Executive Name'}
                                                                </h1>
                                                                <p className="text-blue-200 text-2xl font-semibold mb-4">Chief Executive Officer & Board Member</p>
                                                                <div className="flex items-center gap-8 text-white/90 text-sm">
                                                                    <span className="flex items-center gap-2">
                                                                        <span>📧</span> {resumeData.personalInfo.email || 'ceo@company.com'}
                                                                    </span>
                                                                    <span className="flex items-center gap-2">
                                                                        <span>📱</span> {resumeData.personalInfo.phone || '(555) 123-4567'}
                                                                    </span>
                                                                    <span className="flex items-center gap-2">
                                                                        <span>📍</span> {resumeData.personalInfo.address || 'Executive Location'}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                            <div className="text-right">
                                                                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-3 border border-white/30 mb-3">
                                                                    <div className="text-amber-300 font-bold text-lg">25+</div>
                                                                    <div className="text-white/90 text-xs">Years Leadership</div>
                                                                </div>
                                                                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-3 border border-white/30">
                                                                    <div className="text-amber-300 font-bold text-lg">$500M</div>
                                                                    <div className="text-white/90 text-xs">Revenue Growth</div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="p-8 bg-gradient-to-br from-gray-50 to-blue-50">
                                                    <div className="grid grid-cols-12 gap-8">
                                                        <div className="col-span-8 space-y-8">
                                                            {/* Executive Summary */}
                                                            {resumeData.personalInfo.summary && (
                                                                <section className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-indigo-600">
                                                                    <h3 className="text-xl font-bold text-indigo-600 mb-4 flex items-center">
                                                                        <span className="w-3 h-3 bg-indigo-600 rounded-full mr-3"></span>
                                                                        EXECUTIVE SUMMARY
                                                                    </h3>
                                                                    <p className="text-gray-700 leading-relaxed text-lg">{resumeData.personalInfo.summary}</p>
                                                                </section>
                                                            )}

                                                            {/* Executive Experience */}
                                                            <section className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-blue-600">
                                                                <h3 className="text-xl font-bold text-blue-600 mb-6 flex items-center">
                                                                    <span className="w-3 h-3 bg-blue-600 rounded-full mr-3"></span>
                                                                    EXECUTIVE EXPERIENCE
                                                                </h3>
                                                                {resumeData.experience && resumeData.experience.length > 0 ? (
                                                                    <div className="space-y-6">
                                                                        {resumeData.experience.map((exp: any, index: number) => (
                                                                            <div key={index} className="relative pl-8 border-l-2 border-indigo-200 last:border-l-0">
                                                                                <div className="absolute left-0 top-3 w-4 h-4 bg-indigo-600 rounded-full transform -translate-x-1/2">
                                                                                    <div className="absolute inset-1 bg-white rounded-full"></div>
                                                                                </div>
                                                                                <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-5">
                                                                                    <div className="flex justify-between items-start mb-4">
                                                                                        <div>
                                                                                            <h4 className="text-xl font-bold text-gray-900 mb-1">
                                                                                                {exp.title || 'Chief Executive Officer'}
                                                                                            </h4>
                                                                                            <p className="text-indigo-600 font-semibold text-lg">
                                                                                                {exp.company || 'Fortune 500 Corporation'}
                                                                                            </p>
                                                                                        </div>
                                                                                        <span className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full text-sm font-bold">
                                                                                            {exp.duration || '2018 - Present'}
                                                                                        </span>
                                                                                    </div>
                                                                                    {exp.description && (
                                                                                        <div className="text-gray-700 leading-relaxed">
                                                                                            {exp.description.split('\n').map((line: string, i: number) => (
                                                                                                <div key={i} className="mb-3 flex items-start">
                                                                                                    <span className="text-indigo-500 mr-3 mt-1 font-bold">▸</span>
                                                                                                    <span className="text-lg">{line}</span>
                                                                                                </div>
                                                                                            ))}
                                                                                        </div>
                                                                                    )}
                                                                                </div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                ) : (
                                                                    <div className="text-gray-500 italic text-lg">Add your executive experience to showcase your leadership journey...</div>
                                                                )}
                                                            </section>

                                                            {/* Key Achievements */}
                                                            <section className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-xl p-6 text-white">
                                                                <h3 className="text-xl font-bold mb-6 flex items-center">
                                                                    <span className="w-3 h-3 bg-amber-300 rounded-full mr-3"></span>
                                                                    KEY ACHIEVEMENTS
                                                                </h3>
                                                                <div className="grid grid-cols-2 gap-6">
                                                                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                                                                        <div className="text-3xl font-bold text-amber-300 mb-2">$500M</div>
                                                                        <div className="text-white/90 text-sm">Revenue Growth</div>
                                                                    </div>
                                                                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                                                                        <div className="text-3xl font-bold text-amber-300 mb-2">85%</div>
                                                                        <div className="text-white/90 text-sm">Profit Increase</div>
                                                                    </div>
                                                                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                                                                        <div className="text-3xl font-bold text-amber-300 mb-2">50+</div>
                                                                        <div className="text-white/90 text-sm">Strategic Acquisitions</div>
                                                                    </div>
                                                                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                                                                        <div className="text-3xl font-bold text-amber-300 mb-2">10K+</div>
                                                                        <div className="text-white/90 text-sm">Team Members Led</div>
                                                                    </div>
                                                                </div>
                                                            </section>
                                                        </div>

                                                        <div className="col-span-4 space-y-6">
                                                            {/* Leadership Competencies */}
                                                            <section className="bg-white rounded-xl p-6 shadow-sm">
                                                                <h3 className="text-lg font-bold text-indigo-600 mb-4 flex items-center">
                                                                    <span className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></span>
                                                                    LEADERSHIP COMPETENCIES
                                                                </h3>
                                                                {resumeData.skills && resumeData.skills.length > 0 ? (
                                                                    <div className="space-y-3">
                                                                        {resumeData.skills.map((skill: any, index: number) => (
                                                                            <div key={skill.id || index} className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-3">
                                                                                <div className="flex items-center justify-between">
                                                                                    <span className="text-gray-700 font-semibold">
                                                                                        {typeof skill === 'string' ? skill : skill.name || 'Leadership Skill'}
                                                                                    </span>
                                                                                    <div className="flex space-x-1">
                                                                                        {[...Array(5)].map((_, i) => (
                                                                                            <div
                                                                                                key={i}
                                                                                                className="w-2 h-2 rounded-full bg-indigo-600"
                                                                                            />
                                                                                        ))}
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                ) : (
                                                                    <div className="space-y-3">
                                                                        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-3">
                                                                            <div className="flex items-center justify-between">
                                                                                <span className="text-gray-700 font-semibold">Strategic Planning</span>
                                                                                <div className="flex space-x-1">
                                                                                    {[...Array(5)].map((_, i) => (
                                                                                        <div key={i} className="w-2 h-2 rounded-full bg-indigo-600" />
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-3">
                                                                            <div className="flex items-center justify-between">
                                                                                <span className="text-gray-700 font-semibold">P&L Management</span>
                                                                                <div className="flex space-x-1">
                                                                                    {[...Array(5)].map((_, i) => (
                                                                                        <div key={i} className="w-2 h-2 rounded-full bg-indigo-600" />
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-3">
                                                                            <div className="flex items-center justify-between">
                                                                                <span className="text-gray-700 font-semibold">M&A Integration</span>
                                                                                <div className="flex space-x-1">
                                                                                    {[...Array(5)].map((_, i) => (
                                                                                        <div key={i} className="w-2 h-2 rounded-full bg-indigo-600" />
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-3">
                                                                            <div className="flex items-center justify-between">
                                                                                <span className="text-gray-700 font-semibold">Digital Transformation</span>
                                                                                <div className="flex space-x-1">
                                                                                    {[...Array(5)].map((_, i) => (
                                                                                        <div key={i} className={`w-2 h-2 rounded-full ${i < 4 ? 'bg-indigo-600' : 'bg-gray-200'}`} />
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                )}
                                                            </section>

                                                            {/* Education & Credentials */}
                                                            <section className="bg-white rounded-xl p-6 shadow-sm">
                                                                <h3 className="text-lg font-bold text-blue-600 mb-4 flex items-center">
                                                                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                                                                    EDUCATION & CREDENTIALS
                                                                </h3>
                                                                {resumeData.education && resumeData.education.length > 0 ? (
                                                                    <div className="space-y-4">
                                                                        {resumeData.education.map((edu: any, index: number) => (
                                                                            <div key={index} className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
                                                                                <h4 className="font-bold text-gray-900 text-lg">
                                                                                    {edu.degree || 'Executive MBA'}
                                                                                </h4>
                                                                                <p className="text-blue-600 font-semibold">{edu.institution || 'Harvard Business School'}</p>
                                                                                <div className="flex justify-between text-sm text-gray-600 mt-2">
                                                                                    <span className="font-medium">{edu.year || 'Graduation Year'}</span>
                                                                                    {edu.gpa && edu.gpa.trim() !== '' && (
                                                                                        <span className="font-bold">GPA: {edu.gpa}</span>
                                                                                    )}
                                                                                </div>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                ) : (
                                                                    <div className="space-y-4">
                                                                        <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
                                                                            <h4 className="font-bold text-gray-900 text-lg">Executive MBA</h4>
                                                                            <p className="text-blue-600 font-semibold">Harvard Business School</p>
                                                                            <div className="text-sm text-gray-600 mt-2 font-medium">Distinguished Graduate</div>
                                                                        </div>
                                                                        <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
                                                                            <h4 className="font-bold text-gray-900 text-lg">Master of Science</h4>
                                                                            <p className="text-blue-600 font-semibold">Stanford University</p>
                                                                            <div className="text-sm text-gray-600 mt-2 font-medium">Summa Cum Laude</div>
                                                                        </div>
                                                                    </div>
                                                                )}
                                                            </section>

                                                            {/* Board Positions & Affiliations */}
                                                            <section className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-6">
                                                                <h3 className="text-lg font-bold text-indigo-600 mb-4 flex items-center">
                                                                    <span className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></span>
                                                                    BOARD POSITIONS
                                                                </h3>
                                                                <div className="space-y-3">
                                                                    <div className="flex items-center">
                                                                        <span className="text-indigo-500 mr-3">🏛️</span>
                                                                        <div>
                                                                            <div className="text-gray-700 font-semibold">Board Chairman</div>
                                                                            <div className="text-gray-500 text-sm">Technology Innovation Council</div>
                                                                        </div>
                                                                    </div>
                                                                    <div className="flex items-center">
                                                                        <span className="text-indigo-500 mr-3">🏛️</span>
                                                                        <div>
                                                                            <div className="text-gray-700 font-semibold">Advisory Board Member</div>
                                                                            <div className="text-gray-500 text-sm">Fortune 100 Enterprise</div>
                                                                        </div>
                                                                    </div>
                                                                    <div className="flex items-center">
                                                                        <span className="text-indigo-500 mr-3">🏛️</span>
                                                                        <div>
                                                                            <div className="text-gray-700 font-semibold">Non-Profit Director</div>
                                                                            <div className="text-gray-500 text-sm">Educational Foundation</div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </section>

                                                            {/* Professional Recognitions */}
                                                            <section className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-6">
                                                                <h3 className="text-lg font-bold text-amber-600 mb-4 flex items-center">
                                                                    <span className="w-2 h-2 bg-amber-600 rounded-full mr-3"></span>
                                                                    RECOGNITIONS
                                                                </h3>
                                                                <div className="space-y-2">
                                                                    <div className="flex items-center">
                                                                        <span className="text-amber-500 mr-2">🏆</span>
                                                                        <span className="text-gray-700 text-sm">CEO of the Year Award</span>
                                                                    </div>
                                                                    <div className="flex items-center">
                                                                        <span className="text-amber-500 mr-2">🏆</span>
                                                                        <span className="text-gray-700 text-sm">Industry Leadership Excellence</span>
                                                                    </div>
                                                                    <div className="flex items-center">
                                                                        <span className="text-amber-500 mr-2">🏆</span>
                                                                        <span className="text-gray-700 text-sm">Forbes Business Leader</span>
                                                                    </div>
                                                                </div>
                                                            </section>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    // PDF Preview Mode
                                    <div className="w-full h-[800px] bg-gray-100 rounded-lg flex items-center justify-center">
                                        {isGeneratingPreview ? (
                                            <div className="text-center">
                                                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
                                                <p className="text-gray-600 font-medium">Generating PDF preview...</p>
                                                <p className="text-gray-500 text-sm mt-2">This may take a few seconds</p>
                                            </div>
                                        ) : pdfPreviewUrl ? (
                                            <div className="w-full h-full relative">
                                                {/* Helpful hint about refreshing */}
                                                <div className={`absolute top-2 left-2 right-2 z-10 rounded-lg p-2 text-xs ${lastGeneratedTemplate !== selectedTemplate
                                                    ? 'bg-orange-50 border border-orange-200 text-orange-700'
                                                    : 'bg-blue-50 border border-blue-200 text-blue-700'
                                                    }`}>
                                                    <div className="flex items-center space-x-1">
                                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                        </svg>
                                                        <span>
                                                            {lastGeneratedTemplate !== selectedTemplate
                                                                ? 'Template changed! Click "Refresh PDF Preview" to update.'
                                                                : 'Made changes? Click "Refresh PDF Preview" below to update.'
                                                            }
                                                        </span>
                                                    </div>
                                                </div>
                                                <iframe
                                                    src={`${pdfPreviewUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                                                    className="w-full h-full rounded-lg border-0"
                                                    title="PDF Preview"
                                                    onError={() => {
                                                        console.error('PDF iframe failed to load');
                                                        setPdfPreviewUrl(null);
                                                    }}
                                                />
                                                <div className="absolute top-2 right-2 bg-white rounded-lg shadow-md px-3 py-1 text-sm text-gray-600">
                                                    PDF Preview
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="text-center text-gray-500">
                                                <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                </svg>
                                                <p className="font-medium">PDF preview not available</p>
                                                <p className="text-sm mt-1">Click "Refresh PDF Preview" to try again</p>
                                                <button
                                                    onClick={generatePDFPreview}
                                                    className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                                                >
                                                    Generate Preview
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>

                            <div className="mt-6 space-y-3">
                                <button
                                    onClick={handleGenerateWithAI}
                                    disabled={isAIGenerating}
                                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                                >
                                    {isAIGenerating ? (
                                        <>
                                            <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                            </svg>
                                            <span>Generating...</span>
                                        </>
                                    ) : (
                                        <span>🤖 Generate with AI</span>
                                    )}
                                </button>
                                <button
                                    onClick={downloadPDF}
                                    className={`w-full border-2 py-3 px-4 rounded-lg transition duration-200 font-medium ${isAuthenticated
                                        ? 'border-blue-600 text-blue-600 hover:bg-blue-50'
                                        : 'border-orange-500 text-orange-600 hover:bg-orange-50'
                                        }`}
                                >
                                    {isAuthenticated ? '📄 Download PDF' : '🔒 Sign in to Download PDF'}
                                </button>
                                {!isAuthenticated && (
                                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mt-2">
                                        <div className="flex items-start">
                                            <svg className="w-5 h-5 text-amber-600 mt-0.5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                            </svg>
                                            <div className="text-sm">
                                                <p className="text-amber-800 font-medium">Authentication Required</p>
                                                <p className="text-amber-700 mt-1">Please sign in to download your resume as PDF. Your resume data will be saved to your account.</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                {previewMode === 'pdf' && (
                                    <button
                                        onClick={generatePDFPreview}
                                        disabled={isGeneratingPreview}
                                        className={`w-full border-2 py-3 px-4 rounded-lg transition duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 ${lastGeneratedTemplate !== selectedTemplate
                                            ? 'border-orange-500 text-orange-600 hover:bg-orange-50 animate-pulse'
                                            : 'border-green-500 text-green-600 hover:bg-green-50'
                                            }`}
                                    >
                                        {isGeneratingPreview ? (
                                            <>
                                                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                <span>Generating PDF...</span>
                                            </>
                                        ) : (
                                            <>
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                                </svg>
                                                <span>🔄 Refresh PDF Preview</span>
                                            </>
                                        )}
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* AI Optimization Modal */}
            {showAIOptimization && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold">AI Optimization</h3>
                            <button
                                onClick={() => setShowAIOptimization(false)}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <p className="text-gray-600 mb-4">
                            AI optimization features are being enhanced. Please use the individual AI buttons for now.
                        </p>
                        <button
                            onClick={() => setShowAIOptimization(false)}
                            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Builder;