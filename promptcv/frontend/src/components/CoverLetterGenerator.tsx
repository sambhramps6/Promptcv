import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

interface CoverLetterGeneratorProps {
    resumeId?: number;
}

interface CoverLetter {
    id: number;
    job_title: string;
    company_name: string;
    tone: string;
    industry: string;
    content: string;
    created_at: string;
    updated_at: string;
}

interface JobAnalysis {
    key_requirements: string[];
    preferred_skills: string[];
    company_culture_indicators: string[];
    industry: string;
    experience_level: string;
    key_responsibilities: string[];
    company_values: string[];
}

const CoverLetterGenerator: React.FC<CoverLetterGeneratorProps> = ({ resumeId }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [coverLetters, setCoverLetters] = useState<CoverLetter[]>([]);
    const [selectedCoverLetter, setSelectedCoverLetter] = useState<CoverLetter | null>(null);
    const [jobAnalysis, setJobAnalysis] = useState<JobAnalysis | null>(null);

    // Form states
    const [jobTitle, setJobTitle] = useState('');
    const [companyName, setCompanyName] = useState('');
    const [jobDescription, setJobDescription] = useState('');
    const [tone, setTone] = useState('formal');
    const [industry, setIndustry] = useState('');
    // Removed unused generatedContent state

    // Edit mode
    const [isEditing, setIsEditing] = useState(false);
    const [editContent, setEditContent] = useState('');

    const tones = [
        { value: 'formal', label: 'Formal', description: 'Professional and traditional' },
        { value: 'casual', label: 'Casual', description: 'Friendly and approachable' },
        { value: 'creative', label: 'Creative', description: 'Innovative and expressive' }
    ];

    useEffect(() => {
        fetchCoverLetters();
    }, []);

    const fetchCoverLetters = async () => {
        try {
            const response = await api.get('/cover-letter/');
            setCoverLetters(response.data.data.cover_letters);
        } catch (error) {
            console.error('Error fetching cover letters:', error);
        }
    };

    const analyzeJobDescription = async () => {
        if (!jobDescription) return;

        setIsLoading(true);
        try {
            const response = await api.post('/cover-letter/analyze-job', {
                job_description: jobDescription
            });
            setJobAnalysis(response.data.data);

            // Auto-fill industry if detected
            if (response.data.data.industry && !industry) {
                setIndustry(response.data.data.industry);
            }
        } catch (error) {
            console.error('Error analyzing job description:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const generateCoverLetter = async () => {
        if (!jobTitle || !companyName || !jobDescription) return;

        setIsLoading(true);
        try {
            const response = await api.post('/cover-letter/generate', {
                resume_id: resumeId,
                job_title: jobTitle,
                company_name: companyName,
                job_description: jobDescription,
                tone: tone,
                industry: industry
            });

            const newCoverLetter = response.data.data;
            setCoverLetters(prev => [newCoverLetter, ...prev]);
            setSelectedCoverLetter(newCoverLetter);

            // Clear form
            setJobTitle('');
            setCompanyName('');
            setJobDescription('');
            setJobAnalysis(null);
        } catch (error) {
            console.error('Error generating cover letter:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const regenerateCoverLetter = async (coverLetterId: number, newTone?: string) => {
        setIsLoading(true);
        try {
            const response = await api.post(`/cover-letter/regenerate/${coverLetterId}`, null, {
                params: { tone: newTone }
            });

            const updatedCoverLetter = response.data.data;
            setCoverLetters(prev => prev.map(cl =>
                cl.id === coverLetterId ? { ...cl, content: updatedCoverLetter.content, tone: newTone || cl.tone } : cl
            ));

            if (selectedCoverLetter?.id === coverLetterId) {
                setSelectedCoverLetter(prev => prev ? {
                    ...prev,
                    content: updatedCoverLetter.content,
                    tone: newTone || prev.tone
                } : null);
            }
        } catch (error) {
            console.error('Error regenerating cover letter:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const updateCoverLetter = async (coverLetterId: number) => {
        setIsLoading(true);
        try {
            const response = await api.put(`/cover-letter/${coverLetterId}`, {
                content: editContent
            });

            const updatedCoverLetter = response.data.data;
            setCoverLetters(prev => prev.map(cl =>
                cl.id === coverLetterId ? { ...cl, content: updatedCoverLetter.content } : cl
            ));

            if (selectedCoverLetter?.id === coverLetterId) {
                setSelectedCoverLetter(prev => prev ? { ...prev, content: updatedCoverLetter.content } : null);
            }

            setIsEditing(false);
            setEditContent('');
        } catch (error) {
            console.error('Error updating cover letter:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const deleteCoverLetter = async (coverLetterId: number) => {
        try {
            await api.delete(`/cover-letter/${coverLetterId}`);
            setCoverLetters(prev => prev.filter(cl => cl.id !== coverLetterId));

            if (selectedCoverLetter?.id === coverLetterId) {
                setSelectedCoverLetter(null);
            }
        } catch (error) {
            console.error('Error deleting cover letter:', error);
        }
    };

    const startEditing = (content: string) => {
        setEditContent(content);
        setIsEditing(true);
    };

    const downloadCoverLetter = (content: string, filename: string) => {
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${filename}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="max-w-6xl mx-auto p-6">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">AI Cover Letter Generator</h2>
                <p className="text-gray-600">Create personalized cover letters tailored to specific job opportunities</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cover Letter Generation Form */}
                <div className="lg:col-span-2">
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                        <h3 className="text-lg font-semibold mb-4">Create New Cover Letter</h3>

                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Job Title *
                                    </label>
                                    <input
                                        type="text"
                                        value={jobTitle}
                                        onChange={(e) => setJobTitle(e.target.value)}
                                        placeholder="e.g., Software Engineer"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Company Name *
                                    </label>
                                    <input
                                        type="text"
                                        value={companyName}
                                        onChange={(e) => setCompanyName(e.target.value)}
                                        placeholder="e.g., TechCorp Inc"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Job Description *
                                </label>
                                <textarea
                                    value={jobDescription}
                                    onChange={(e) => setJobDescription(e.target.value)}
                                    placeholder="Paste the job description here..."
                                    rows={6}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <button
                                    onClick={analyzeJobDescription}
                                    disabled={isLoading || !jobDescription}
                                    className="mt-2 text-blue-600 hover:text-blue-800 text-sm disabled:opacity-50"
                                >
                                    {isLoading ? 'Analyzing...' : 'Analyze Job Description'}
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Tone
                                    </label>
                                    <select
                                        value={tone}
                                        onChange={(e) => setTone(e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        {tones.map(t => (
                                            <option key={t.value} value={t.value}>
                                                {t.label} - {t.description}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Industry
                                    </label>
                                    <input
                                        type="text"
                                        value={industry}
                                        onChange={(e) => setIndustry(e.target.value)}
                                        placeholder="e.g., Technology"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <button
                                onClick={generateCoverLetter}
                                disabled={isLoading || !jobTitle || !companyName || !jobDescription}
                                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? 'Generating...' : 'Generate Cover Letter'}
                            </button>
                        </div>
                    </div>

                    {/* Job Analysis Results */}
                    {jobAnalysis && (
                        <div className="mt-6 bg-white border border-gray-200 rounded-lg p-6">
                            <h3 className="text-lg font-semibold mb-4">Job Analysis Results</h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <h4 className="font-medium text-gray-900 mb-2">Key Requirements</h4>
                                    <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                                        {jobAnalysis.key_requirements.map((req, index) => (
                                            <li key={index}>{req}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div>
                                    <h4 className="font-medium text-gray-900 mb-2">Preferred Skills</h4>
                                    <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                                        {jobAnalysis.preferred_skills.map((skill, index) => (
                                            <li key={index}>{skill}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                <div>
                                    <span className="font-medium">Industry:</span> {jobAnalysis.industry}
                                </div>
                                <div>
                                    <span className="font-medium">Level:</span> {jobAnalysis.experience_level}
                                </div>
                                <div>
                                    <span className="font-medium">Culture:</span> {jobAnalysis.company_culture_indicators.join(', ')}
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Cover Letter List */}
                <div>
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                        <h3 className="text-lg font-semibold mb-4">Your Cover Letters</h3>

                        {coverLetters.length === 0 ? (
                            <p className="text-gray-500 text-sm">No cover letters yet. Create your first one!</p>
                        ) : (
                            <div className="space-y-3">
                                {coverLetters.map(cl => (
                                    <div
                                        key={cl.id}
                                        className={`p-3 border rounded-md cursor-pointer transition-colors ${selectedCoverLetter?.id === cl.id
                                                ? 'border-blue-500 bg-blue-50'
                                                : 'border-gray-200 hover:border-gray-300'
                                            }`}
                                        onClick={() => setSelectedCoverLetter(cl)}
                                    >
                                        <div className="font-medium text-sm">{cl.job_title}</div>
                                        <div className="text-sm text-gray-600">{cl.company_name}</div>
                                        <div className="text-xs text-gray-500 mt-1">
                                            {cl.tone} • {new Date(cl.created_at).toLocaleDateString()}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Selected Cover Letter Display */}
            {selectedCoverLetter && (
                <div className="mt-8 bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="text-lg font-semibold">
                                {selectedCoverLetter.job_title} at {selectedCoverLetter.company_name}
                            </h3>
                            <p className="text-sm text-gray-600">
                                {selectedCoverLetter.tone} tone • {selectedCoverLetter.industry}
                            </p>
                        </div>

                        <div className="flex space-x-2">
                            <button
                                onClick={() => startEditing(selectedCoverLetter.content)}
                                className="text-blue-600 hover:text-blue-800 text-sm"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => downloadCoverLetter(
                                    selectedCoverLetter.content,
                                    `${selectedCoverLetter.company_name}_${selectedCoverLetter.job_title}_cover_letter`
                                )}
                                className="text-green-600 hover:text-green-800 text-sm"
                            >
                                Download
                            </button>
                            <button
                                onClick={() => regenerateCoverLetter(selectedCoverLetter.id)}
                                disabled={isLoading}
                                className="text-orange-600 hover:text-orange-800 text-sm disabled:opacity-50"
                            >
                                Regenerate
                            </button>
                            <button
                                onClick={() => deleteCoverLetter(selectedCoverLetter.id)}
                                className="text-red-600 hover:text-red-800 text-sm"
                            >
                                Delete
                            </button>
                        </div>
                    </div>

                    {isEditing ? (
                        <div className="space-y-4">
                            <textarea
                                value={editContent}
                                onChange={(e) => setEditContent(e.target.value)}
                                rows={15}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                            />
                            <div className="flex space-x-3">
                                <button
                                    onClick={() => updateCoverLetter(selectedCoverLetter.id)}
                                    disabled={isLoading}
                                    className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {isLoading ? 'Saving...' : 'Save Changes'}
                                </button>
                                <button
                                    onClick={() => {
                                        setIsEditing(false);
                                        setEditContent('');
                                    }}
                                    className="bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-gray-50 p-4 rounded-md">
                            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                                {selectedCoverLetter.content}
                            </pre>
                        </div>
                    )}

                    {/* Tone Regeneration Options */}
                    {!isEditing && (
                        <div className="mt-4 flex items-center space-x-2">
                            <span className="text-sm text-gray-600">Regenerate with different tone:</span>
                            {tones.filter(t => t.value !== selectedCoverLetter.tone).map(t => (
                                <button
                                    key={t.value}
                                    onClick={() => regenerateCoverLetter(selectedCoverLetter.id, t.value)}
                                    disabled={isLoading}
                                    className="text-blue-600 hover:text-blue-800 text-sm disabled:opacity-50"
                                >
                                    {t.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default CoverLetterGenerator;
