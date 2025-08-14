import React, { useState } from 'react';
import { api } from '../services/api';

interface AIOptimizationProps {
    resumeId?: number;
    onOptimizationComplete?: (data: any) => void;
}

interface OptimizationResult {
    type: string;
    content: string;
    score?: number;
}

const AIOptimization: React.FC<AIOptimizationProps> = ({ resumeId, onOptimizationComplete }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [optimizationResults, setOptimizationResults] = useState<OptimizationResult[]>([]);
    const [selectedOptimizations, setSelectedOptimizations] = useState<string[]>(['keywords', 'ats_score']);
    const [industry, setIndustry] = useState('technology');
    const [bulletPointInput, setBulletPointInput] = useState('');
    const [jobTitle, setJobTitle] = useState('');
    const [grammarInput, setGrammarInput] = useState('');
    const [atsScore, setAtsScore] = useState<any>(null);

    const industries = [
        'technology', 'marketing', 'finance', 'healthcare', 'sales', 'education', 'consulting'
    ];

    const optimizationTypes = [
        { value: 'bullet_points', label: 'Smart Bullet Points' },
        { value: 'keywords', label: 'Keyword Optimization' },
        { value: 'ats_score', label: 'ATS Compatibility' },
        { value: 'grammar', label: 'Grammar & Style' }
    ];

    const handleBulletPointGeneration = async () => {
        if (!bulletPointInput || !jobTitle) return;

        setIsLoading(true);
        try {
            const response = await api.post('/ai/bullet-points', {
                experience: bulletPointInput,
                job_title: jobTitle,
                industry
            });

            setOptimizationResults(prev => [...prev, {
                type: 'bullet_points',
                content: response.data.data.bullet_points.join('\n')
            }]);

            setBulletPointInput('');
        } catch (error) {
            console.error('Error generating bullet points:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleGrammarImprovement = async () => {
        if (!grammarInput) return;

        setIsLoading(true);
        try {
            const response = await api.post('/ai/improve-grammar', {
                content: grammarInput
            });

            setOptimizationResults(prev => [...prev, {
                type: 'grammar',
                content: response.data.data.improved_content
            }]);

            setGrammarInput('');
        } catch (error) {
            console.error('Error improving grammar:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleFullResumeOptimization = async () => {
        if (!resumeId) return;

        setIsLoading(true);
        try {
            const response = await api.post(`/ai/optimize-resume/${resumeId}?industry=${industry}`, {
                optimization_types: selectedOptimizations
            });

            const data = response.data.data;

            // Process ATS score if available
            if (data.ats_analysis) {
                setAtsScore(data.ats_analysis);
            }

            // Add other optimizations to results
            Object.entries(data).forEach(([key, value]) => {
                if (key !== 'ats_analysis' && typeof value === 'string') {
                    setOptimizationResults(prev => [...prev, {
                        type: key,
                        content: value as string
                    }]);
                }
            });

            onOptimizationComplete?.(data);
        } catch (error) {
            console.error('Error optimizing resume:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const ATSScoreDisplay = ({ score }: { score: any }) => (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">ATS Compatibility Score</h3>

            <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl font-bold text-gray-900">{score.overall_score}%</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${score.overall_score >= 80 ? 'bg-green-100 text-green-800' :
                            score.overall_score >= 60 ? 'bg-yellow-100 text-yellow-800' :
                                'bg-red-100 text-red-800'
                        }`}>
                        {score.overall_score >= 80 ? 'Excellent' :
                            score.overall_score >= 60 ? 'Good' : 'Needs Improvement'}
                    </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                        className={`h-2 rounded-full ${score.overall_score >= 80 ? 'bg-green-500' :
                                score.overall_score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                        style={{ width: `${score.overall_score}%` }}
                    ></div>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                    <div className="text-xl font-semibold text-blue-600">{score.keyword_score}%</div>
                    <div className="text-sm text-gray-600">Keywords</div>
                </div>
                <div className="text-center">
                    <div className="text-xl font-semibold text-green-600">{score.format_score}%</div>
                    <div className="text-sm text-gray-600">Format</div>
                </div>
                <div className="text-center">
                    <div className="text-xl font-semibold text-purple-600">{score.readability_score}%</div>
                    <div className="text-sm text-gray-600">Readability</div>
                </div>
            </div>

            {score.suggestions && score.suggestions.length > 0 && (
                <div>
                    <h4 className="font-semibold mb-2">Improvement Suggestions:</h4>
                    <ul className="list-disc list-inside space-y-1">
                        {score.suggestions.map((suggestion: string, index: number) => (
                            <li key={index} className="text-sm text-gray-700">{suggestion}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">AI Resume Optimization</h2>
                <p className="text-gray-600">Enhance your resume with AI-powered optimization tools</p>
            </div>

            {/* Industry Selection */}
            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Industry
                </label>
                <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    {industries.map(ind => (
                        <option key={ind} value={ind}>
                            {ind.charAt(0).toUpperCase() + ind.slice(1)}
                        </option>
                    ))}
                </select>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Individual Tools */}
                <div className="space-y-6">
                    <h3 className="text-lg font-semibold">Individual Optimization Tools</h3>

                    {/* Bullet Point Generator */}
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                        <h4 className="font-semibold mb-3">Smart Bullet Points</h4>
                        <div className="space-y-3">
                            <input
                                type="text"
                                placeholder="Job Title"
                                value={jobTitle}
                                onChange={(e) => setJobTitle(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <textarea
                                placeholder="Describe your work experience..."
                                value={bulletPointInput}
                                onChange={(e) => setBulletPointInput(e.target.value)}
                                rows={3}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <button
                                onClick={handleBulletPointGeneration}
                                disabled={isLoading || !bulletPointInput || !jobTitle}
                                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? 'Generating...' : 'Generate Bullet Points'}
                            </button>
                        </div>
                    </div>

                    {/* Grammar Improvement */}
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                        <h4 className="font-semibold mb-3">Grammar & Style Improvement</h4>
                        <div className="space-y-3">
                            <textarea
                                placeholder="Enter text to improve..."
                                value={grammarInput}
                                onChange={(e) => setGrammarInput(e.target.value)}
                                rows={3}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <button
                                onClick={handleGrammarImprovement}
                                disabled={isLoading || !grammarInput}
                                className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? 'Improving...' : 'Improve Grammar & Style'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Full Resume Optimization */}
                <div className="space-y-6">
                    <h3 className="text-lg font-semibold">Full Resume Optimization</h3>

                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                        <h4 className="font-semibold mb-3">Optimization Options</h4>
                        <div className="space-y-3">
                            {optimizationTypes.map(type => (
                                <label key={type.value} className="flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={selectedOptimizations.includes(type.value)}
                                        onChange={(e) => {
                                            if (e.target.checked) {
                                                setSelectedOptimizations(prev => [...prev, type.value]);
                                            } else {
                                                setSelectedOptimizations(prev => prev.filter(opt => opt !== type.value));
                                            }
                                        }}
                                        className="mr-2"
                                    />
                                    {type.label}
                                </label>
                            ))}

                            <button
                                onClick={handleFullResumeOptimization}
                                disabled={isLoading || !resumeId || selectedOptimizations.length === 0}
                                className="w-full bg-orange-600 text-white py-2 px-4 rounded-md hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                            >
                                {isLoading ? 'Optimizing...' : 'Optimize Resume'}
                            </button>
                        </div>
                    </div>

                    {/* ATS Score Display */}
                    {atsScore && <ATSScoreDisplay score={atsScore} />}
                </div>
            </div>

            {/* Optimization Results */}
            {optimizationResults.length > 0 && (
                <div className="mt-8">
                    <h3 className="text-lg font-semibold mb-4">Optimization Results</h3>
                    <div className="space-y-4">
                        {optimizationResults.map((result, index) => (
                            <div key={index} className="bg-white border border-gray-200 rounded-lg p-6">
                                <h4 className="font-semibold mb-2 capitalize">
                                    {result.type.replace('_', ' ')}
                                    {result.score && <span className="ml-2 text-blue-600">({result.score}%)</span>}
                                </h4>
                                <div className="bg-gray-50 p-4 rounded-md">
                                    <pre className="whitespace-pre-wrap font-sans">{result.content}</pre>
                                </div>
                                <button
                                    onClick={() => navigator.clipboard.writeText(result.content)}
                                    className="mt-2 text-blue-600 hover:text-blue-800 text-sm"
                                >
                                    Copy to Clipboard
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AIOptimization;
