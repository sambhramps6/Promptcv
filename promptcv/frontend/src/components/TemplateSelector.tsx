import React, { useState } from 'react';
import { templateStyles, templateCategories, atsCompatibleTemplates, templatesByLayout } from '../data/templateStyles'

interface TemplateSelectorProps {
    selectedTemplate: string;
    onTemplateSelect: (templateId: string) => void;
    className?: string;
}

const TemplateSelector: React.FC<TemplateSelectorProps> = ({
    selectedTemplate,
    onTemplateSelect,
    className = ""
}) => {
    const [activeCategory, setActiveCategory] = useState('all');
    const [showFilters, setShowFilters] = useState(false);

    // Filter templates based on active category
    const getFilteredTemplates = () => {
        switch (activeCategory) {
            case 'all':
                return Object.values(templateStyles);
            case 'ats':
                return atsCompatibleTemplates;
            case 'single':
                return templatesByLayout.single;
            case 'sidebar':
                return [...templatesByLayout.sidebarLeft, ...templatesByLayout.sidebarRight];
            case 'two-column':
                return templatesByLayout.twoColumn;
            default:
                return templateCategories[activeCategory] || Object.values(templateStyles);
        }
    };

    const categories = [
        { id: 'all', name: 'All Templates', count: Object.keys(templateStyles).length },
        { id: 'modern', name: 'Modern', count: templateCategories.modern.length },
        { id: 'minimalist', name: 'Minimalist', count: templateCategories.minimalist.length },
        { id: 'creative', name: 'Creative', count: templateCategories.creative.length },
        { id: 'professional', name: 'Professional', count: templateCategories.professional.length },
        { id: 'executive', name: 'Executive', count: templateCategories.executive.length },
        { id: 'tech', name: 'Tech', count: templateCategories.tech.length },
        { id: 'finance', name: 'Finance', count: templateCategories.finance.length },
        { id: 'legal', name: 'Legal', count: templateCategories.legal.length },
        { id: 'freshers', name: 'Freshers', count: templateCategories.freshers.length },
        { id: 'designers', name: 'Designers', count: templateCategories.designers.length }
    ];

    const layoutFilters = [
        { id: 'ats', name: 'ATS Compatible', count: atsCompatibleTemplates.length },
        { id: 'single', name: 'Single Column', count: templatesByLayout.single.length },
        { id: 'sidebar', name: 'Sidebar Layout', count: templatesByLayout.sidebarLeft.length + templatesByLayout.sidebarRight.length },
        { id: 'two-column', name: 'Two Column', count: templatesByLayout.twoColumn.length }
    ];

    const filteredTemplates = getFilteredTemplates();

    return (
        <div className={`template-selector ${className}`}>
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800">
                    Choose Template ({filteredTemplates.length} available)
                </h3>
                <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                    {showFilters ? 'Hide Filters' : 'Show Filters'}
                </button>
            </div>

            {/* Filters */}
            {showFilters && (
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                    {/* Category Filters */}
                    <div className="mb-4">
                        <h4 className="text-sm font-semibold text-gray-700 mb-2">Categories</h4>
                        <div className="flex flex-wrap gap-2">
                            {categories.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() => setActiveCategory(category.id)}
                                    className={`px-3 py-1 rounded-full text-sm transition-colors ${activeCategory === category.id
                                            ? 'bg-blue-500 text-white'
                                            : 'bg-white text-gray-700 hover:bg-gray-100'
                                        }`}
                                >
                                    {category.name} ({category.count})
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Layout Filters */}
                    <div>
                        <h4 className="text-sm font-semibold text-gray-700 mb-2">Layout & Features</h4>
                        <div className="flex flex-wrap gap-2">
                            {layoutFilters.map((filter) => (
                                <button
                                    key={filter.id}
                                    onClick={() => setActiveCategory(filter.id)}
                                    className={`px-3 py-1 rounded-full text-sm transition-colors ${activeCategory === filter.id
                                            ? 'bg-green-500 text-white'
                                            : 'bg-white text-gray-700 hover:bg-gray-100'
                                        }`}
                                >
                                    {filter.name} ({filter.count})
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Template Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTemplates.map((template) => (
                    <div
                        key={template.id}
                        onClick={() => onTemplateSelect(template.id)}
                        className={`template-card cursor-pointer border-2 rounded-lg p-4 transition-all hover:shadow-lg ${selectedTemplate === template.id
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                    >
                        {/* Template Preview */}
                        <div
                            className="template-preview h-48 rounded-lg mb-3 p-4 text-xs"
                            style={{
                                backgroundColor: template.colors.background,
                                color: template.colors.text,
                                fontFamily: template.typography.fontFamily.split(',')[0]
                            }}
                        >
                            {/* Mini Header */}
                            <div
                                className="mb-3 pb-2"
                                style={{
                                    borderBottom: template.sections.border ? `1px solid ${template.colors.accent}` : 'none'
                                }}
                            >
                                <div
                                    className="font-bold"
                                    style={{
                                        color: template.colors.primary,
                                        fontSize: '14px'
                                    }}
                                >
                                    John Doe
                                </div>
                                <div
                                    style={{
                                        color: template.colors.secondary,
                                        fontSize: '10px'
                                    }}
                                >
                                    Software Engineer
                                </div>
                            </div>

                            {/* Mini Sections */}
                            <div className="space-y-2">
                                {['Experience', 'Education', 'Skills'].map((section, idx) => (
                                    <div key={idx}>
                                        <div
                                            className="font-semibold"
                                            style={{
                                                color: template.colors.primary,
                                                fontSize: '9px'
                                            }}
                                        >
                                            {section.toUpperCase()}
                                        </div>
                                        <div className="h-2 bg-gray-100 rounded mt-1"></div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Template Info */}
                        <div className="template-info">
                            <h4 className="font-semibold text-gray-800 mb-1">{template.name}</h4>
                            <div className="flex items-center justify-between text-xs text-gray-600">
                                <span className="bg-gray-100 px-2 py-1 rounded">{template.category}</span>
                                <span className="capitalize">{template.layout.replace('-', ' ')}</span>
                            </div>
                            <div className="flex items-center justify-between mt-2 text-xs">
                                <span className={`px-2 py-1 rounded ${template.atsCompatible
                                        ? 'bg-green-100 text-green-700'
                                        : 'bg-yellow-100 text-yellow-700'
                                    }`}>
                                    {template.atsCompatible ? 'ATS Compatible' : 'Creative Design'}
                                </span>
                                {selectedTemplate === template.id && (
                                    <span className="text-blue-500 font-semibold">✓ Selected</span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* No Results */}
            {filteredTemplates.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                    <p>No templates found for the selected filters.</p>
                    <button
                        onClick={() => setActiveCategory('all')}
                        className="mt-2 text-blue-500 hover:text-blue-600"
                    >
                        Show all templates
                    </button>
                </div>
            )}

            {/* Template Stats */}
            <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">Template Statistics</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                        <span className="text-gray-600">Total Templates:</span>
                        <span className="ml-2 font-semibold">{Object.keys(templateStyles).length}</span>
                    </div>
                    <div>
                        <span className="text-gray-600">ATS Compatible:</span>
                        <span className="ml-2 font-semibold text-green-600">{atsCompatibleTemplates.length}</span>
                    </div>
                    <div>
                        <span className="text-gray-600">Creative Designs:</span>
                        <span className="ml-2 font-semibold text-purple-600">
                            {Object.keys(templateStyles).length - atsCompatibleTemplates.length}
                        </span>
                    </div>
                    <div>
                        <span className="text-gray-600">Categories:</span>
                        <span className="ml-2 font-semibold">{categories.length - 1}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TemplateSelector;
