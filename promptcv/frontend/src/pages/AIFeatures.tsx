import React, { useState } from 'react';
import AIOptimization from '../components/AIOptimization';
import CoverLetterGenerator from '../components/CoverLetterGenerator';
import AdvancedTemplateBuilder from '../components/AdvancedTemplateBuilder';

const AIFeatures: React.FC = () => {
    const [activeFeature, setActiveFeature] = useState<'optimization' | 'cover-letter' | 'template-builder'>('optimization');
    const [selectedResumeId] = useState<number | undefined>();

    const features = [
        {
            id: 'optimization',
            name: 'AI Resume Optimization',
            description: 'Enhance your resume with AI-powered optimization tools',
            icon: '🧠',
            color: 'blue'
        },
        {
            id: 'cover-letter',
            name: 'AI Cover Letter Generator',
            description: 'Create personalized cover letters for any job',
            icon: '📝',
            color: 'green'
        },
        {
            id: 'template-builder',
            name: 'Advanced Template Builder',
            description: 'Design custom resume templates with drag-and-drop tools',
            icon: '🎨',
            color: 'purple'
        }
    ];

    const getColorClasses = (color: string, isActive: boolean) => {
        const colors = {
            blue: isActive
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100',
            green: isActive
                ? 'bg-green-600 text-white border-green-600'
                : 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100',
            purple: isActive
                ? 'bg-purple-600 text-white border-purple-600'
                : 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100'
        };
        return colors[color as keyof typeof colors];
    };

    return (
        <div className="min-h-screen bg-gray-50 pt-20">
            {/* Header */}
            <div className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="py-8">
                        <div className="text-center">
                            <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                                🚀 AI-Powered Resume Features
                            </h1>
                            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
                                Take your resume to the next level with cutting-edge AI technology.
                                Optimize content, generate cover letters, and create stunning templates.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Feature Navigation */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {features.map((feature) => (
                        <button
                            key={feature.id}
                            onClick={() => setActiveFeature(feature.id as any)}
                            className={`p-6 border-2 rounded-xl transition-all duration-200 text-left ${getColorClasses(feature.color, activeFeature === feature.id)
                                }`}
                        >
                            <div className="flex items-center space-x-3 mb-3">
                                <span className="text-2xl">{feature.icon}</span>
                                <h3 className="text-lg font-semibold">{feature.name}</h3>
                            </div>
                            <p className="text-sm opacity-90">{feature.description}</p>
                        </button>
                    ))}
                </div>

                {/* Feature Content */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    {activeFeature === 'optimization' && (
                        <div className="p-8">
                            <div className="mb-6 text-center">
                                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                                    🧠 AI Resume Optimization
                                </h2>
                                <p className="text-gray-600 max-w-2xl mx-auto">
                                    Leverage artificial intelligence to enhance your resume content with smart bullet points,
                                    keyword optimization, ATS compatibility scoring, and grammar improvements.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
                                <div className="bg-blue-50 p-4 rounded-lg text-center">
                                    <div className="text-2xl mb-2">✨</div>
                                    <h4 className="font-semibold text-blue-900">Smart Bullet Points</h4>
                                    <p className="text-sm text-blue-700">AI-generated impactful bullet points</p>
                                </div>
                                <div className="bg-green-50 p-4 rounded-lg text-center">
                                    <div className="text-2xl mb-2">🎯</div>
                                    <h4 className="font-semibold text-green-900">Keyword Optimization</h4>
                                    <p className="text-sm text-green-700">Industry-specific keyword integration</p>
                                </div>
                                <div className="bg-orange-50 p-4 rounded-lg text-center">
                                    <div className="text-2xl mb-2">📊</div>
                                    <h4 className="font-semibold text-orange-900">ATS Scoring</h4>
                                    <p className="text-sm text-orange-700">Applicant Tracking System compatibility</p>
                                </div>
                                <div className="bg-purple-50 p-4 rounded-lg text-center">
                                    <div className="text-2xl mb-2">📝</div>
                                    <h4 className="font-semibold text-purple-900">Grammar & Style</h4>
                                    <p className="text-sm text-purple-700">Professional writing enhancement</p>
                                </div>
                            </div>

                            <AIOptimization
                                resumeId={selectedResumeId}
                                onOptimizationComplete={(data) => {
                                    console.log('Optimization completed:', data);
                                }}
                            />
                        </div>
                    )}

                    {activeFeature === 'cover-letter' && (
                        <div className="p-8">
                            <div className="mb-6 text-center">
                                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                                    📝 AI Cover Letter Generator
                                </h2>
                                <p className="text-gray-600 max-w-2xl mx-auto">
                                    Create personalized, compelling cover letters tailored to specific job opportunities.
                                    Analyze job descriptions, match company culture, and choose the perfect tone.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
                                <div className="bg-blue-50 p-4 rounded-lg text-center">
                                    <div className="text-2xl mb-2">🔍</div>
                                    <h4 className="font-semibold text-blue-900">Job Analysis</h4>
                                    <p className="text-sm text-blue-700">AI-powered job description analysis</p>
                                </div>
                                <div className="bg-green-50 p-4 rounded-lg text-center">
                                    <div className="text-2xl mb-2">🏢</div>
                                    <h4 className="font-semibold text-green-900">Company Research</h4>
                                    <p className="text-sm text-green-700">Automated company culture matching</p>
                                </div>
                                <div className="bg-orange-50 p-4 rounded-lg text-center">
                                    <div className="text-2xl mb-2">🎭</div>
                                    <h4 className="font-semibant text-orange-900">Tone Matching</h4>
                                    <p className="text-sm text-orange-700">Formal, casual, or creative styles</p>
                                </div>
                                <div className="bg-purple-50 p-4 rounded-lg text-center">
                                    <div className="text-2xl mb-2">🔄</div>
                                    <h4 className="font-semibold text-purple-900">Resume Sync</h4>
                                    <p className="text-sm text-purple-700">Auto-sync with resume data</p>
                                </div>
                            </div>

                            <CoverLetterGenerator resumeId={selectedResumeId} />
                        </div>
                    )}

                    {activeFeature === 'template-builder' && (
                        <div className="p-8">
                            <div className="mb-6 text-center">
                                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                                    🎨 Advanced Template Builder
                                </h2>
                                <p className="text-gray-600 max-w-2xl mx-auto">
                                    Design stunning, professional resume templates with our intuitive drag-and-drop builder.
                                    Customize colors, fonts, layouts, and create industry-specific designs.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
                                <div className="bg-blue-50 p-4 rounded-lg text-center">
                                    <div className="text-2xl mb-2">🖱️</div>
                                    <h4 className="font-semibold text-blue-900">Drag & Drop</h4>
                                    <p className="text-sm text-blue-700">Intuitive template design interface</p>
                                </div>
                                <div className="bg-green-50 p-4 rounded-lg text-center">
                                    <div className="text-2xl mb-2">🎨</div>
                                    <h4 className="font-semibold text-green-900">Color Schemes</h4>
                                    <p className="text-sm text-green-700">Professional color customization</p>
                                </div>
                                <div className="bg-orange-50 p-4 rounded-lg text-center">
                                    <div className="text-2xl mb-2">🔤</div>
                                    <h4 className="font-semibold text-orange-900">Font Selection</h4>
                                    <p className="text-sm text-orange-700">Premium typography options</p>
                                </div>
                                <div className="bg-purple-50 p-4 rounded-lg text-center">
                                    <div className="text-2xl mb-2">🏭</div>
                                    <h4 className="font-semibold text-purple-900">Industry Templates</h4>
                                    <p className="text-sm text-purple-700">Specialized industry designs</p>
                                </div>
                            </div>

                            <AdvancedTemplateBuilder
                                onTemplateSelect={(template) => {
                                    console.log('Template selected:', template);
                                    // You can handle template selection here
                                }}
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* Features Comparison */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        Why Choose Our AI Features?
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Our AI-powered tools are designed to give you a competitive edge in today's job market
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                        <div className="text-3xl mb-4">⚡</div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Lightning Fast</h3>
                        <p className="text-gray-600">
                            Generate optimized content in seconds, not hours. Our AI processes your information
                            instantly to deliver professional results.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                        <div className="text-3xl mb-4">🎯</div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Industry-Specific</h3>
                        <p className="text-gray-600">
                            Tailored content for your specific industry with relevant keywords and terminology
                            that recruiters and ATS systems recognize.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                        <div className="text-3xl mb-4">🤖</div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">AI-Powered</h3>
                        <p className="text-gray-600">
                            Leverage advanced GPT-4 technology to create compelling, professional content
                            that stands out from the competition.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                        <div className="text-3xl mb-4">📊</div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">ATS Optimized</h3>
                        <p className="text-gray-600">
                            Ensure your resume passes through Applicant Tracking Systems with our
                            comprehensive ATS compatibility scoring and optimization.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                        <div className="text-3xl mb-4">🔄</div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Continuous Learning</h3>
                        <p className="text-gray-600">
                            Our AI continuously learns from successful job applications and industry trends
                            to provide you with the most effective content.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                        <div className="text-3xl mb-4">💼</div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Professional Quality</h3>
                        <p className="text-gray-600">
                            Create documents that match the quality of professional resume writing services
                            at a fraction of the cost and time.
                        </p>
                    </div>
                </div>
            </div>

            {/* Call to Action */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
                <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold mb-4">
                        Ready to Transform Your Job Search?
                    </h2>
                    <p className="text-xl mb-8 opacity-90">
                        Join thousands of professionals who have accelerated their careers with our AI-powered tools
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => setActiveFeature('optimization')}
                            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                        >
                            Start Optimizing Now
                        </button>
                        <button
                            onClick={() => setActiveFeature('cover-letter')}
                            className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                        >
                            Generate Cover Letter
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIFeatures;
