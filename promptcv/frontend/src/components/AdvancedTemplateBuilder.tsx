import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

interface TemplateBuilderProps {
    onTemplateSelect?: (template: any) => void;
}

interface CustomTemplate {
    id: number;
    name: string;
    industry: string;
    layout_type: string;
    color_scheme: string[];
    font_family: string;
    is_public: boolean;
    created_at: string;
    updated_at: string;
}

interface TemplateData {
    id: string;
    layout: any;
    sections: any;
    styling: {
        colors: {
            primary: string;
            secondary: string;
            accent: string;
        };
        fonts: {
            primary: string;
            secondary: string;
        };
        spacing: any;
    };
}

const AdvancedTemplateBuilder: React.FC<TemplateBuilderProps> = ({ onTemplateSelect }) => {
    const [templates, setTemplates] = useState<CustomTemplate[]>([]);
    const [publicTemplates, setPublicTemplates] = useState<CustomTemplate[]>([]);
    const [selectedTemplate, setSelectedTemplate] = useState<TemplateData | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [activeTab, setActiveTab] = useState<'create' | 'customize' | 'browse'>('create');

    // Creation form states
    const [templateName, setTemplateName] = useState('');
    const [selectedLayout, setSelectedLayout] = useState('classic');
    const [selectedIndustry, setSelectedIndustry] = useState('');
    const [selectedSections, setSelectedSections] = useState<string[]>([]);
    const [isPublic, setIsPublic] = useState(false);

    // Customization states
    const [primaryColor, setPrimaryColor] = useState('#333333');
    const [secondaryColor, setSecondaryColor] = useState('#666666');
    const [accentColor, setAccentColor] = useState('#0066CC');
    const [primaryFont, setPrimaryFont] = useState('Arial');
    const [secondaryFont, setSecondaryFont] = useState('Arial');

    // Available options
    const [availableLayouts, setAvailableLayouts] = useState<any>({});
    const [availableIndustries, setAvailableIndustries] = useState<any>({});
    const [availableFonts, setAvailableFonts] = useState<string[]>([]);
    const [colorSchemes, setColorSchemes] = useState<any>({});

    const [previewData, setPreviewData] = useState<any>(null);

    useEffect(() => {
        fetchInitialData();
    }, []);

    const fetchInitialData = async () => {
        try {
            const [templatesRes, publicRes, layoutsRes, industriesRes, fontsRes, colorsRes] = await Promise.all([
                api.get('/template-builder/'),
                api.get('/template-builder/public'),
                api.get('/template-builder/layouts/available'),
                api.get('/template-builder/industries/available'),
                api.get('/template-builder/fonts/available'),
                api.get('/template-builder/colors/default')
            ]);

            setTemplates(templatesRes.data.data.templates);
            setPublicTemplates(publicRes.data.data.templates);
            setAvailableLayouts(layoutsRes.data.data.layouts);
            setAvailableIndustries(industriesRes.data.data.industries);
            setAvailableFonts(fontsRes.data.data.fonts);
            setColorSchemes(colorsRes.data.data.schemes);
        } catch (error) {
            console.error('Error fetching initial data:', error);
        }
    };

    const availableSections = [
        'header', 'summary', 'experience', 'education', 'skills', 'projects',
        'technical_skills', 'portfolio', 'achievements', 'certifications', 'executive_summary'
    ];

    const createTemplate = async () => {
        if (!templateName || !selectedLayout) return;

        setIsLoading(true);
        try {
            const response = await api.post('/template-builder/create', {
                name: templateName,
                layout_type: selectedLayout,
                sections: selectedSections.length > 0 ? selectedSections : undefined,
                industry: selectedIndustry || undefined,
                is_public: isPublic
            });

            const newTemplate = response.data.data;
            setTemplates(prev => [newTemplate, ...prev]);
            setSelectedTemplate(newTemplate.template_data);

            // Reset form
            setTemplateName('');
            setSelectedSections([]);
            setSelectedIndustry('');
            setIsPublic(false);

            setActiveTab('customize');
        } catch (error) {
            console.error('Error creating template:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const createIndustryTemplate = async () => {
        if (!selectedIndustry) return;

        setIsLoading(true);
        try {
            const response = await api.post('/template-builder/industry-template', {
                industry: selectedIndustry,
                customizations: {
                    colors: [primaryColor, secondaryColor, accentColor],
                    font: primaryFont
                }
            });

            setSelectedTemplate(response.data.data.template_data);
            setActiveTab('customize');
        } catch (error) {
            console.error('Error creating industry template:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const customizeTemplate = async (templateId: number) => {
        setIsLoading(true);
        try {
            const response = await api.put(`/template-builder/customize/${templateId}`, {
                colors: [primaryColor, secondaryColor, accentColor],
                primary_font: primaryFont,
                secondary_font: secondaryFont,
                sections: selectedSections.length > 0 ? selectedSections : undefined
            });

            setSelectedTemplate(response.data.data.template_data);

            // Update template in list
            setTemplates(prev => prev.map(t =>
                t.id === templateId ? { ...t, updated_at: response.data.data.updated_at } : t
            ));
        } catch (error) {
            console.error('Error customizing template:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const previewTemplate = async () => {
        if (!selectedTemplate) return;

        setIsLoading(true);
        try {
            const response = await api.post('/template-builder/preview', {
                template_data: selectedTemplate
            });

            setPreviewData(response.data.data);
        } catch (error) {
            console.error('Error generating preview:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const deleteTemplate = async (templateId: number) => {
        try {
            await api.delete(`/template-builder/${templateId}`);
            setTemplates(prev => prev.filter(t => t.id !== templateId));

            if (selectedTemplate) {
                setSelectedTemplate(null);
            }
        } catch (error) {
            console.error('Error deleting template:', error);
        }
    };

    const loadTemplate = async (templateId: number) => {
        setIsLoading(true);
        try {
            const response = await api.get(`/template-builder/${templateId}`);
            const templateData = response.data.data;

            setSelectedTemplate(templateData.template_data);

            // Update customization form with template data
            if (templateData.template_data.styling) {
                const colors = templateData.template_data.styling.colors;
                const fonts = templateData.template_data.styling.fonts;

                setPrimaryColor(colors.primary || '#333333');
                setSecondaryColor(colors.secondary || '#666666');
                setAccentColor(colors.accent || '#0066CC');
                setPrimaryFont(fonts.primary || 'Arial');
                setSecondaryFont(fonts.secondary || 'Arial');
            }

            setActiveTab('customize');
        } catch (error) {
            console.error('Error loading template:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const ColorPicker = ({ label, value, onChange }: { label: string; value: string; onChange: (color: string) => void }) => (
        <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700 w-20">{label}:</label>
            <input
                type="color"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-8 h-8 border border-gray-300 rounded cursor-pointer"
            />
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-20 px-2 py-1 text-xs border border-gray-300 rounded"
            />
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto p-6">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Advanced Template Builder</h2>
                <p className="text-gray-600">Create custom resume templates with drag-and-drop design tools</p>
            </div>

            {/* Tab Navigation */}
            <div className="border-b border-gray-200 mb-6">
                <nav className="-mb-px flex space-x-8">
                    {[
                        { id: 'create', label: 'Create Template' },
                        { id: 'customize', label: 'Customize' },
                        { id: 'browse', label: 'Browse Templates' }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === tab.id
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </nav>
            </div>

            {/* Create Template Tab */}
            {activeTab === 'create' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <div className="bg-white border border-gray-200 rounded-lg p-6">
                            <h3 className="text-lg font-semibold mb-4">Create New Template</h3>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Template Name *
                                    </label>
                                    <input
                                        type="text"
                                        value={templateName}
                                        onChange={(e) => setTemplateName(e.target.value)}
                                        placeholder="e.g., Modern Tech Resume"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Layout Type
                                    </label>
                                    <select
                                        value={selectedLayout}
                                        onChange={(e) => setSelectedLayout(e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        {Object.entries(availableLayouts).map(([key, layout]: [string, any]) => (
                                            <option key={key} value={key}>
                                                {key.charAt(0).toUpperCase() + key.slice(1)} - {layout.columns} column(s)
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Industry (Optional)
                                    </label>
                                    <select
                                        value={selectedIndustry}
                                        onChange={(e) => setSelectedIndustry(e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">Select Industry</option>
                                        {Object.keys(availableIndustries).map(industry => (
                                            <option key={industry} value={industry}>
                                                {industry.charAt(0).toUpperCase() + industry.slice(1)}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Sections
                                    </label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {availableSections.map(section => (
                                            <label key={section} className="flex items-center">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedSections.includes(section)}
                                                    onChange={(e) => {
                                                        if (e.target.checked) {
                                                            setSelectedSections(prev => [...prev, section]);
                                                        } else {
                                                            setSelectedSections(prev => prev.filter(s => s !== section));
                                                        }
                                                    }}
                                                    className="mr-2"
                                                />
                                                <span className="text-sm capitalize">{section.replace('_', ' ')}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <label className="flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={isPublic}
                                        onChange={(e) => setIsPublic(e.target.checked)}
                                        className="mr-2"
                                    />
                                    <span className="text-sm">Make template public</span>
                                </label>

                                <div className="flex space-x-3">
                                    <button
                                        onClick={createTemplate}
                                        disabled={isLoading || !templateName || !selectedLayout}
                                        className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isLoading ? 'Creating...' : 'Create Template'}
                                    </button>

                                    {selectedIndustry && (
                                        <button
                                            onClick={createIndustryTemplate}
                                            disabled={isLoading}
                                            className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:opacity-50"
                                        >
                                            {isLoading ? 'Creating...' : 'Create Industry Template'}
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Color Schemes */}
                        <div className="bg-white border border-gray-200 rounded-lg p-6">
                            <h3 className="text-lg font-semibold mb-4">Quick Color Schemes</h3>
                            <div className="grid grid-cols-1 gap-3">
                                {Object.entries(colorSchemes).map(([name, colors]: [string, any]) => (
                                    <button
                                        key={name}
                                        onClick={() => {
                                            setPrimaryColor(colors[0]);
                                            setSecondaryColor(colors[1]);
                                            setAccentColor(colors[2]);
                                        }}
                                        className="flex items-center justify-between p-3 border border-gray-200 rounded-md hover:bg-gray-50"
                                    >
                                        <span className="capitalize font-medium">{name}</span>
                                        <div className="flex space-x-1">
                                            {colors.map((color: string, index: number) => (
                                                <div
                                                    key={index}
                                                    className="w-6 h-6 rounded border border-gray-300"
                                                    style={{ backgroundColor: color }}
                                                />
                                            ))}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* My Templates */}
                    <div className="bg-white border border-gray-200 rounded-lg p-6">
                        <h3 className="text-lg font-semibold mb-4">My Templates</h3>

                        {templates.length === 0 ? (
                            <p className="text-gray-500 text-sm">No templates yet. Create your first one!</p>
                        ) : (
                            <div className="space-y-3">
                                {templates.map(template => (
                                    <div
                                        key={template.id}
                                        className="p-3 border border-gray-200 rounded-md hover:bg-gray-50"
                                    >
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <div className="font-medium">{template.name}</div>
                                                <div className="text-sm text-gray-600">
                                                    {template.industry} • {template.layout_type}
                                                </div>
                                                <div className="text-xs text-gray-500">
                                                    Created: {new Date(template.created_at).toLocaleDateString()}
                                                </div>
                                            </div>

                                            <div className="flex space-x-2">
                                                <button
                                                    onClick={() => loadTemplate(template.id)}
                                                    className="text-blue-600 hover:text-blue-800 text-sm"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => deleteTemplate(template.id)}
                                                    className="text-red-600 hover:text-red-800 text-sm"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Customize Tab */}
            {activeTab === 'customize' && selectedTemplate && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white border border-gray-200 rounded-lg p-6">
                            <h3 className="text-lg font-semibold mb-4">Color Customization</h3>

                            <div className="space-y-3">
                                <ColorPicker
                                    label="Primary"
                                    value={primaryColor}
                                    onChange={setPrimaryColor}
                                />
                                <ColorPicker
                                    label="Secondary"
                                    value={secondaryColor}
                                    onChange={setSecondaryColor}
                                />
                                <ColorPicker
                                    label="Accent"
                                    value={accentColor}
                                    onChange={setAccentColor}
                                />
                            </div>
                        </div>

                        <div className="bg-white border border-gray-200 rounded-lg p-6">
                            <h3 className="text-lg font-semibold mb-4">Font Selection</h3>

                            <div className="space-y-3">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Primary Font
                                    </label>
                                    <select
                                        value={primaryFont}
                                        onChange={(e) => setPrimaryFont(e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        {availableFonts.map(font => (
                                            <option key={font} value={font}>{font}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Secondary Font
                                    </label>
                                    <select
                                        value={secondaryFont}
                                        onChange={(e) => setSecondaryFont(e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        {availableFonts.map(font => (
                                            <option key={font} value={font}>{font}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="flex space-x-3">
                            <button
                                onClick={previewTemplate}
                                disabled={isLoading}
                                className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:opacity-50"
                            >
                                {isLoading ? 'Generating...' : 'Preview'}
                            </button>

                            <button
                                onClick={() => selectedTemplate && customizeTemplate(Number(selectedTemplate.id))}
                                disabled={isLoading || !selectedTemplate}
                                className="flex-1 bg-yellow-600 text-white py-2 px-4 rounded-md hover:bg-yellow-700 disabled:opacity-50"
                            >
                                {isLoading ? 'Saving...' : 'Save Customization'}
                            </button>

                            <button
                                onClick={() => onTemplateSelect?.(selectedTemplate)}
                                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
                            >
                                Use Template
                            </button>
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                        {previewData ? (
                            <div className="bg-white border border-gray-200 rounded-lg p-6">
                                <h3 className="text-lg font-semibold mb-4">Template Preview</h3>
                                <div className="border border-gray-300 rounded-lg overflow-hidden">
                                    <style dangerouslySetInnerHTML={{ __html: previewData.css_styles }} />
                                    <div className="resume-template p-8 bg-white">
                                        <div className="resume-header">
                                            <div className="resume-name">{previewData.sample_data.name}</div>
                                            <div className="resume-title">{previewData.sample_data.title}</div>
                                            <div className="resume-contact">
                                                {previewData.sample_data.email} | {previewData.sample_data.phone}
                                            </div>
                                        </div>

                                        <div className="resume-section">
                                            <div className="section-title">Professional Summary</div>
                                            <div className="item-description">{previewData.sample_data.summary}</div>
                                        </div>

                                        <div className="resume-section">
                                            <div className="section-title">Experience</div>
                                            {previewData.sample_data.experience.map((exp: any, index: number) => (
                                                <div key={index} className="experience-item">
                                                    <div className="item-title">{exp.title}</div>
                                                    <div className="item-company">{exp.company}</div>
                                                    <div className="item-dates">{exp.dates}</div>
                                                    <div className="item-description">{exp.description}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-white border border-gray-200 rounded-lg p-6">
                                <div className="text-center text-gray-500 py-12">
                                    <p>Click "Preview" to see how your template looks</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Browse Templates Tab */}
            {activeTab === 'browse' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {publicTemplates.map(template => (
                        <div
                            key={template.id}
                            className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                        >
                            <div className="mb-4">
                                <h3 className="font-semibold text-lg">{template.name}</h3>
                                <p className="text-sm text-gray-600">
                                    {template.industry} • {template.layout_type}
                                </p>
                            </div>

                            <div className="flex items-center justify-between mb-4">
                                <div className="flex space-x-1">
                                    {template.color_scheme.map((color, index) => (
                                        <div
                                            key={index}
                                            className="w-4 h-4 rounded border border-gray-300"
                                            style={{ backgroundColor: color }}
                                        />
                                    ))}
                                </div>
                                <span className="text-sm text-gray-600">{template.font_family}</span>
                            </div>

                            <button
                                onClick={() => loadTemplate(template.id)}
                                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
                            >
                                Use Template
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AdvancedTemplateBuilder;
