import { templateStyles } from '../data/templateStyles';

// Helper functions for template management
export const templateUtils = {
    // Get template by ID
    getTemplate: (templateId: string) => {
        return templateStyles[templateId] || templateStyles.modern_professional;
    },

    // Get templates by category
    getTemplatesByCategory: (category: string) => {
        return Object.values(templateStyles).filter(template =>
            template.category.toLowerCase() === category.toLowerCase()
        );
    },

    // Get ATS compatible templates
    getATSTemplates: () => {
        return Object.values(templateStyles).filter(template => template.atsCompatible);
    },

    // Get templates by layout
    getTemplatesByLayout: (layout: string) => {
        return Object.values(templateStyles).filter(template => template.layout === layout);
    },

    // Get template color scheme
    getTemplateColors: (templateId: string) => {
        const template = templateUtils.getTemplate(templateId);
        return template.colors;
    },

    // Get template typography
    getTemplateTypography: (templateId: string) => {
        const template = templateUtils.getTemplate(templateId);
        return template.typography;
    },

    // Get template spacing
    getTemplateSpacing: (templateId: string) => {
        const template = templateUtils.getTemplate(templateId);
        return template.spacing;
    },

    // Check if template is ATS compatible
    isATSCompatible: (templateId: string) => {
        const template = templateUtils.getTemplate(templateId);
        return template.atsCompatible;
    },

    // Get template preview data
    getTemplatePreview: (templateId: string) => {
        const template = templateUtils.getTemplate(templateId);
        return {
            id: template.id,
            name: template.name,
            category: template.category,
            layout: template.layout,
            atsCompatible: template.atsCompatible,
            colors: template.colors,
            preview: {
                container: template.container,
                header: template.header,
                sections: template.sections
            }
        };
    },

    // Get all template IDs
    getAllTemplateIds: () => {
        return Object.keys(templateStyles);
    },

    // Get template statistics
    getTemplateStats: () => {
        const allTemplates = Object.values(templateStyles);
        const stats = {
            total: allTemplates.length,
            atsCompatible: allTemplates.filter(t => t.atsCompatible).length,
            categories: {},
            layouts: {}
        };

        // Count by category
        allTemplates.forEach(template => {
            stats.categories[template.category] = (stats.categories[template.category] || 0) + 1;
        });

        // Count by layout
        allTemplates.forEach(template => {
            stats.layouts[template.layout] = (stats.layouts[template.layout] || 0) + 1;
        });

        return stats;
    },

    // Search templates
    searchTemplates: (query: string) => {
        const searchTerm = query.toLowerCase();
        return Object.values(templateStyles).filter(template =>
            template.name.toLowerCase().includes(searchTerm) ||
            template.category.toLowerCase().includes(searchTerm) ||
            template.id.toLowerCase().includes(searchTerm)
        );
    },

    // Get recommended templates based on user profile
    getRecommendedTemplates: (userProfile: {
        isExperienced?: boolean;
        industry?: string;
        needsATS?: boolean;
        preferredLayout?: string;
    }) => {
        let templates = Object.values(templateStyles);

        // Filter by ATS requirement
        if (userProfile.needsATS) {
            templates = templates.filter(t => t.atsCompatible);
        }

        // Filter by industry/category
        if (userProfile.industry) {
            const industryTemplates = templates.filter(t =>
                t.category.toLowerCase().includes(userProfile.industry.toLowerCase())
            );
            if (industryTemplates.length > 0) {
                templates = industryTemplates;
            }
        }

        // Filter by layout preference
        if (userProfile.preferredLayout) {
            const layoutTemplates = templates.filter(t => t.layout === userProfile.preferredLayout);
            if (layoutTemplates.length > 0) {
                templates = layoutTemplates;
            }
        }

        // Return top 6 recommendations
        return templates.slice(0, 6);
    },

    // Get template CSS classes string
    getTemplateClasses: (templateId: string, section?: string) => {
        const template = templateUtils.getTemplate(templateId);

        if (section) {
            switch (section) {
                case 'container':
                    return template.container;
                case 'header':
                    return template.header.style;
                case 'section-title':
                    return template.sections.title;
                case 'section-content':
                    return template.sections.content;
                default:
                    return '';
            }
        }

        return template.container;
    },

    // Convert template to CSS variables
    getTemplateCSSVariables: (templateId: string) => {
        const template = templateUtils.getTemplate(templateId);

        return {
            '--template-primary': template.colors.primary,
            '--template-secondary': template.colors.secondary,
            '--template-accent': template.colors.accent,
            '--template-text': template.colors.text,
            '--template-background': template.colors.background,
            '--template-font-family': template.typography.fontFamily,
            '--template-name-size': template.typography.nameSize,
            '--template-title-size': template.typography.titleSize,
            '--template-heading-size': template.typography.headingSize,
            '--template-body-size': template.typography.bodySize
        };
    }
};

// Template validation
export const templateValidation = {
    // Validate template structure
    validateTemplate: (template: any) => {
        const required = ['id', 'name', 'category', 'layout', 'colors', 'typography', 'spacing'];
        const missing = required.filter(field => !template[field]);

        if (missing.length > 0) {
            return { valid: false, errors: [`Missing required fields: ${missing.join(', ')}`] };
        }

        return { valid: true, errors: [] };
    },

    // Validate template colors
    validateColors: (colors: any) => {
        const required = ['primary', 'secondary', 'accent', 'text', 'background'];
        const missing = required.filter(field => !colors[field]);

        if (missing.length > 0) {
            return { valid: false, errors: [`Missing color fields: ${missing.join(', ')}`] };
        }

        // Validate hex color format
        const hexPattern = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
        const invalidColors = required.filter(field =>
            colors[field] && !hexPattern.test(colors[field])
        );

        if (invalidColors.length > 0) {
            return { valid: false, errors: [`Invalid color format: ${invalidColors.join(', ')}`] };
        }

        return { valid: true, errors: [] };
    }
};

// Template presets for quick setup
export const templatePresets = {
    // Corporate preset
    corporate: {
        recommended: ['professional_classic', 'professional_corporate', 'professional_formal'],
        colors: ['#1e40af', '#374151', '#0f172a'],
        layouts: ['single', 'sidebar-left']
    },

    // Creative preset
    creative: {
        recommended: ['creative_vibrant', 'creative_artistic', 'creative_designer'],
        colors: ['#f59e0b', '#8b5cf6', '#ef4444'],
        layouts: ['sidebar-left', 'two-column']
    },

    // Tech preset
    tech: {
        recommended: ['tech_developer', 'tech_software', 'modern_tech'],
        colors: ['#065f46', '#1e40af', '#7c3aed'],
        layouts: ['sidebar-left', 'single']
    },

    // Entry level preset
    entryLevel: {
        recommended: ['freshers_graduate', 'freshers_student', 'minimalist_clean'],
        colors: ['#059669', '#2563eb', '#1f2937'],
        layouts: ['single', 'sidebar-left']
    }
};

export default templateUtils;
