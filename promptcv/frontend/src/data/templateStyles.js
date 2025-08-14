// 50 Professional Resume Template Styles for PromptCV
// Organized by category: Modern, Minimalist, Creative, Professional, Executive, Tech, Finance, Legal, Freshers, Designers


export const templateStyles = {
    // ========== MODERN TEMPLATES (10) ==========
    modern_professional: {
        id: 'modern_professional',
        name: 'Modern Professional',
        category: 'Modern',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'single',
        colors: {
            primary: '#2563eb',
            secondary: '#1e40af',
            accent: '#3b82f6',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Arial, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'border-b-3 border-blue-600 pb-6 mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'uppercase tracking-wide',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    modern_sleek: {
        id: 'modern_sleek',
        name: 'Modern Sleek',
        category: 'Modern',
        container: 'max-w-4xl mx-auto shadow-xl',
        layout: 'sidebar-left',
        colors: {
            primary: '#059669',
            secondary: '#047857',
            accent: '#10b981',
            text: '#374151',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Helvetica, sans-serif',
            nameSize: 'text-4xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-6',
            item: 'mb-3'
        },
        header: {
            style: 'bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-lg mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'font-bold border-b-2 pb-2',
            content: 'space-y-3',
            border: true
        },
        atsCompatible: false
    },

    modern_minimal: {
        id: 'modern_minimal',
        name: 'Modern Minimal',
        category: 'Modern',
        container: 'max-w-4xl mx-auto shadow-xl bg-gradient-to-br from-white to-blue-50 rounded-xl',
        layout: 'single',
        colors: {
            primary: '#2563eb',
            secondary: '#6366f1',
            accent: '#818cf8',
            text: '#1e293b',
            background: '#f8fafc'
        },
        typography: {
            fontFamily: 'Inter, Lato, system-ui, sans-serif',
            nameSize: 'text-4xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-base'
        },
        spacing: {
            container: 'p-10',
            section: 'mb-10',
            item: 'mb-5'
        },
        header: {
            style: 'border-b-4 border-blue-600 pb-8 mb-10',
            alignment: 'left'
        },
        sections: {
            title: 'uppercase tracking-wide text-blue-700',
            content: 'space-y-5',
            border: true
        },
        atsCompatible: true
    },

    modern_bold: {
        id: 'modern_bold',
        name: 'Modern Bold',
        category: 'Modern',
        container: 'max-w-4xl mx-auto shadow-2xl bg-gradient-to-br from-white to-red-50 rounded-xl',
        layout: 'two-column',
        colors: {
            primary: '#dc2626',
            secondary: '#b91c1c',
            accent: '#ef4444',
            text: '#1e293b',
            background: '#fff1f2'
        },
        typography: {
            fontFamily: 'Nunito, Arial, sans-serif',
            nameSize: 'text-5xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-base'
        },
        spacing: {
            container: 'p-12',
            section: 'mb-10',
            item: 'mb-5'
        },
        header: {
            style: 'bg-red-100 p-8 rounded-xl mb-10 border-b-4 border-red-600',
            alignment: 'center'
        },
        sections: {
            title: 'font-bold border-l-4 pl-4 text-red-700',
            content: 'space-y-5',
            border: true
        },
        atsCompatible: true
    },

    modern_elegant: {
        id: 'modern_elegant',
        name: 'Modern Elegant',
        category: 'Modern',
        container: 'max-w-4xl mx-auto shadow-2xl bg-gradient-to-br from-white to-purple-50 rounded-xl',
        layout: 'sidebar-right',
        colors: {
            primary: '#7c3aed',
            secondary: '#6d28d9',
            accent: '#8b5cf6',
            text: '#312e81',
            background: '#f5f3ff'
        },
        typography: {
            fontFamily: 'Lato, Georgia, serif',
            nameSize: 'text-4xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-base'
        },
        spacing: {
            container: 'p-10',
            section: 'mb-10',
            item: 'mb-5'
        },
        header: {
            style: 'border-b-4 border-purple-400 pb-8 mb-10',
            alignment: 'center'
        },
        sections: {
            title: 'italic border-b-2 border-purple-200 pb-2 text-purple-700',
            content: 'space-y-5',
            border: true
        },
        atsCompatible: true
    },

    modern_tech: {
        id: 'modern_tech',
        name: 'Modern Tech',
        category: 'Modern',
        container: 'max-w-4xl mx-auto shadow-2xl bg-gradient-to-br from-white to-cyan-50 rounded-xl',
        layout: 'sidebar-left',
        colors: {
            primary: '#0891b2',
            secondary: '#0e7490',
            accent: '#06b6d4',
            text: '#0f172a',
            background: '#ecfeff'
        },
        typography: {
            fontFamily: 'Fira Mono, Inter, monospace',
            nameSize: 'text-4xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-base'
        },
        spacing: {
            container: 'p-10',
            section: 'mb-10',
            item: 'mb-5'
        },
        header: {
            style: 'bg-cyan-100 p-8 border-l-8 border-cyan-500 mb-10 rounded-xl',
            alignment: 'left'
        },
        sections: {
            title: 'font-mono uppercase tracking-wide text-cyan-700',
            content: 'space-y-5 font-mono text-base',
            border: true
        },
        atsCompatible: true
    },

    modern_gradient: {
        id: 'modern_gradient',
        name: 'Modern Gradient',
        category: 'Modern',
        container: 'max-w-4xl mx-auto shadow-2xl bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl',
        layout: 'single',
        colors: {
            primary: '#1e40af',
            secondary: '#7c3aed',
            accent: '#6366f1',
            text: '#312e81',
            background: '#f3f4f6'
        },
        typography: {
            fontFamily: 'Lato, Arial, sans-serif',
            nameSize: 'text-5xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-base'
        },
        spacing: {
            container: 'p-12',
            section: 'mb-10',
            item: 'mb-5'
        },
        header: {
            style: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white p-10 rounded-xl mb-10 border-b-4 border-blue-600',
            alignment: 'center',
            background: 'linear-gradient(135deg, #1e40af, #7c3aed)'
        },
        sections: {
            title: 'text-blue-700 border-b-2 border-blue-200 pb-2',
            content: 'space-y-5',
            border: true
        },
        atsCompatible: true
    },

    modern_clean: {
        id: 'modern_clean',
        name: 'Modern Clean',
        category: 'Modern',
        container: 'max-w-4xl mx-auto shadow-xl bg-gradient-to-br from-white to-gray-50 rounded-xl',
        layout: 'two-column',
        colors: {
            primary: '#374151',
            secondary: '#6b7280',
            accent: '#9ca3af',
            text: '#0f172a',
            background: '#f9fafb'
        },
        typography: {
            fontFamily: 'Inter, Lato, sans-serif',
            nameSize: 'text-4xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-base'
        },
        spacing: {
            container: 'p-10',
            section: 'mb-10',
            item: 'mb-5'
        },
        header: {
            style: 'border-b-4 border-gray-300 pb-8 mb-10',
            alignment: 'left'
        },
        sections: {
            title: 'uppercase text-xs tracking-widest text-gray-700',
            content: 'space-y-5',
            border: true
        },
        atsCompatible: true
    },

    modern_corporate: {
        id: 'modern_corporate',
        name: 'Modern Corporate',
        category: 'Modern',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'sidebar-right',
        colors: {
            primary: '#1f2937',
            secondary: '#374151',
            accent: '#6b7280',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Arial, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-gray-50 p-6 border-t-4 border-gray-800 mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'font-bold text-gray-800 border-b border-gray-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    modern_dynamic: {
        id: 'modern_dynamic',
        name: 'Modern Dynamic',
        category: 'Modern',
        container: 'max-w-4xl mx-auto shadow-2xl bg-gradient-to-br from-white to-gray-100 rounded-xl',
        layout: 'sidebar-right',
        colors: {
            primary: '#1f2937',
            secondary: '#374151',
            accent: '#6b7280',
            text: '#0f172a',
            background: '#f3f4f6'
        },
        typography: {
            fontFamily: 'Nunito, Arial, sans-serif',
            nameSize: 'text-4xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-base'
        },
        spacing: {
            container: 'p-10',
            section: 'mb-10',
            item: 'mb-5'
        },
        header: {
            style: 'border-b-4 border-gray-400 pb-8 mb-10',
            alignment: 'left'
        },
        sections: {
            title: 'uppercase text-xs tracking-widest text-gray-700',
            content: 'space-y-5',
            border: true
        },
        atsCompatible: true
    },

    // ========== MINIMALIST TEMPLATES (10) ==========
    minimalist_pure: {
        id: 'minimalist_pure',
        name: 'Minimalist Pure',
        category: 'Minimalist',
        container: 'max-w-4xl mx-auto',
        layout: 'single',
        colors: {
            primary: '#000000',
            secondary: '#666666',
            accent: '#cccccc',
            text: '#333333',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Helvetica, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-lg',
            headingSize: 'text-base',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-10',
            section: 'mb-10',
            item: 'mb-4'
        },
        header: {
            style: 'text-center mb-12',
            alignment: 'center'
        },
        sections: {
            title: 'uppercase tracking-widest text-xs mb-6',
            content: 'space-y-4',
            border: false
        },
        atsCompatible: true
    },

    minimalist_light: {
        id: 'minimalist_light',
        name: 'Minimalist Light',
        category: 'Minimalist',
        container: 'max-w-4xl mx-auto',
        layout: 'two-column',
        colors: {
            primary: '#4a5568',
            secondary: '#718096',
            accent: '#e2e8f0',
            text: '#2d3748',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Georgia, serif',
            nameSize: 'text-4xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'border-b border-gray-200 pb-8 mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-gray-600 font-light tracking-wide mb-4',
            content: 'space-y-4',
            border: false
        },
        atsCompatible: true
    },

    minimalist_mono: {
        id: 'minimalist_mono',
        name: 'Minimalist Mono',
        category: 'Minimalist',
        container: 'max-w-4xl mx-auto',
        layout: 'single',
        colors: {
            primary: '#1a202c',
            secondary: '#4a5568',
            accent: '#718096',
            text: '#2d3748',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'SF Mono, monospace',
            nameSize: 'text-3xl',
            titleSize: 'text-lg',
            headingSize: 'text-base',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'font-mono uppercase text-sm tracking-wider mb-4',
            content: 'space-y-4 font-mono',
            border: false
        },
        atsCompatible: true
    },

    minimalist_zen: {
        id: 'minimalist_zen',
        name: 'Minimalist Zen',
        category: 'Minimalist',
        container: 'max-w-4xl mx-auto',
        layout: 'sidebar-right',
        colors: {
            primary: '#2d3748',
            secondary: '#4a5568',
            accent: '#e2e8f0',
            text: '#2d3748',
            background: '#f7fafc'
        },
        typography: {
            fontFamily: 'system-ui, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-lg',
            headingSize: 'text-base',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'text-center mb-10',
            alignment: 'center'
        },
        sections: {
            title: 'text-gray-700 font-light text-lg mb-4',
            content: 'space-y-4',
            border: false
        },
        atsCompatible: true
    },

    minimalist_space: {
        id: 'minimalist_space',
        name: 'Minimalist Space',
        category: 'Minimalist',
        container: 'max-w-4xl mx-auto',
        layout: 'single',
        colors: {
            primary: '#1a202c',
            secondary: '#2d3748',
            accent: '#cbd5e0',
            text: '#1a202c',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Inter, sans-serif',
            nameSize: 'text-5xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-12',
            section: 'mb-12',
            item: 'mb-6'
        },
        header: {
            style: 'text-center mb-16',
            alignment: 'center'
        },
        sections: {
            title: 'text-center text-sm uppercase tracking-widest mb-8',
            content: 'space-y-6',
            border: false
        },
        atsCompatible: true
    },

    minimalist_swiss: {
        id: 'minimalist_swiss',
        name: 'Minimalist Swiss',
        category: 'Minimalist',
        container: 'max-w-4xl mx-auto',
        layout: 'two-column',
        colors: {
            primary: '#000000',
            secondary: '#333333',
            accent: '#ff0000',
            text: '#000000',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Helvetica, Arial, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-lg',
            headingSize: 'text-base',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'uppercase font-bold text-sm tracking-wide mb-4',
            content: 'space-y-4',
            border: false
        },
        atsCompatible: true
    },

    minimalist_dots: {
        id: 'minimalist_dots',
        name: 'Minimalist Dots',
        category: 'Minimalist',
        container: 'max-w-4xl mx-auto',
        layout: 'sidebar-left',
        colors: {
            primary: '#2563eb',
            secondary: '#1e40af',
            accent: '#dbeafe',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'system-ui, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-lg',
            headingSize: 'text-base',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'border-b border-blue-200 pb-6 mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'text-blue-600 text-sm uppercase tracking-wide mb-4',
            content: 'space-y-4',
            border: false
        },
        atsCompatible: true
    },

    minimalist_clean: {
        id: 'minimalist_clean',
        name: 'Minimalist Clean',
        category: 'Minimalist',
        container: 'max-w-4xl mx-auto',
        layout: 'single',
        colors: {
            primary: '#374151',
            secondary: '#6b7280',
            accent: '#f3f4f6',
            text: '#111827',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'ui-sans-serif, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-lg',
            headingSize: 'text-base',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'pb-6 mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'text-gray-600 font-medium mb-4',
            content: 'space-y-4',
            border: false
        },
        atsCompatible: true
    },

    minimalist_simple: {
        id: 'minimalist_simple',
        name: 'Minimalist Simple',
        category: 'Minimalist',
        container: 'max-w-4xl mx-auto',
        layout: 'two-column',
        colors: {
            primary: '#0f172a',
            secondary: '#334155',
            accent: '#e2e8f0',
            text: '#0f172a',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Times, serif',
            nameSize: 'text-4xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'text-center border-b border-gray-200 pb-6 mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-slate-700 font-serif mb-4',
            content: 'space-y-4',
            border: false
        },
        atsCompatible: true
    },

    minimalist_basic: {
        id: 'minimalist_basic',
        name: 'Minimalist Basic',
        category: 'Minimalist',
        container: 'max-w-4xl mx-auto',
        layout: 'single',
        colors: {
            primary: '#1f2937',
            secondary: '#4b5563',
            accent: '#d1d5db',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Arial, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-lg',
            headingSize: 'text-base',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'text-gray-800 font-semibold mb-4',
            content: 'space-y-4',
            border: false
        },
        atsCompatible: true
    },

    // ========== CREATIVE TEMPLATES (10) ==========
    creative_vibrant: {
        id: 'creative_vibrant',
        name: 'Creative Vibrant',
        category: 'Creative',
        container: 'max-w-4xl mx-auto shadow-2xl',
        layout: 'sidebar-left',
        colors: {
            primary: '#f59e0b',
            secondary: '#d97706',
            accent: '#fbbf24',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Comic Sans MS, cursive',
            nameSize: 'text-4xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-6 rounded-lg mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-orange-600 font-bold text-lg border-b-3 border-orange-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: false
    },

    creative_artistic: {
        id: 'creative_artistic',
        name: 'Creative Artistic',
        category: 'Creative',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'two-column',
        colors: {
            primary: '#8b5cf6',
            secondary: '#7c3aed',
            accent: '#a78bfa',
            text: '#374151',
            background: '#faf5ff'
        },
        typography: {
            fontFamily: 'Brush Script MT, cursive',
            nameSize: 'text-5xl',
            titleSize: 'text-2xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-purple-100 p-8 rounded-xl mb-8 border-4 border-purple-300',
            alignment: 'center'
        },
        sections: {
            title: 'text-purple-700 font-bold text-xl italic border-b-2 border-purple-400 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: false
    },

    creative_colorful: {
        id: 'creative_colorful',
        name: 'Creative Colorful',
        category: 'Creative',
        container: 'max-w-4xl mx-auto shadow-xl',
        layout: 'sidebar-right',
        colors: {
            primary: '#ef4444',
            secondary: '#dc2626',
            accent: '#f87171',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Trebuchet MS, sans-serif',
            nameSize: 'text-4xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-gradient-to-br from-red-400 via-pink-500 to-purple-600 text-white p-6 rounded-lg mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-red-600 font-bold border-l-4 border-red-400 pl-4',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: false
    },

    creative_modern: {
        id: 'creative_modern',
        name: 'Creative Modern',
        category: 'Creative',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'single',
        colors: {
            primary: '#06b6d4',
            secondary: '#0891b2',
            accent: '#22d3ee',
            text: '#0f172a',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Futura, sans-serif',
            nameSize: 'text-4xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-cyan-50 border-t-8 border-cyan-500 p-6 mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'text-cyan-600 font-bold uppercase tracking-wide border-b border-cyan-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: false
    },

    creative_designer: {
        id: 'creative_designer',
        name: 'Creative Designer',
        category: 'Creative',
        container: 'max-w-4xl mx-auto shadow-2xl',
        layout: 'sidebar-left',
        colors: {
            primary: '#10b981',
            secondary: '#059669',
            accent: '#34d399',
            text: '#065f46',
            background: '#ecfdf5'
        },
        typography: {
            fontFamily: 'Impact, sans-serif',
            nameSize: 'text-5xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-gradient-to-r from-green-500 to-emerald-600 text-white p-8 rounded-xl mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-green-700 font-bold text-2xl border-b-4 border-green-400 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: false
    },

    creative_playful: {
        id: 'creative_playful',
        name: 'Creative Playful',
        category: 'Creative',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'two-column',
        colors: {
            primary: '#f97316',
            secondary: '#ea580c',
            accent: '#fb923c',
            text: '#1f2937',
            background: '#fff7ed'
        },
        typography: {
            fontFamily: 'Fredoka One, cursive',
            nameSize: 'text-4xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-orange-100 border-8 border-orange-300 p-6 rounded-2xl mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-orange-600 font-bold text-xl border-b-3 border-orange-400 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: false
    },

    creative_bold: {
        id: 'creative_bold',
        name: 'Creative Bold',
        category: 'Creative',
        container: 'max-w-4xl mx-auto shadow-xl',
        layout: 'sidebar-right',
        colors: {
            primary: '#be123c',
            secondary: '#9f1239',
            accent: '#f43f5e',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Anton, sans-serif',
            nameSize: 'text-5xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-rose-600 text-white p-8 transform -skew-y-1 mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-rose-600 font-black text-2xl uppercase tracking-wide border-b-4 border-rose-400 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: false
    },

    creative_geometric: {
        id: 'creative_geometric',
        name: 'Creative Geometric',
        category: 'Creative',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'single',
        colors: {
            primary: '#4338ca',
            secondary: '#3730a3',
            accent: '#6366f1',
            text: '#1e1b4b',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Orbitron, monospace',
            nameSize: 'text-4xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-indigo-100 border-l-12 border-indigo-600 p-6 mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'text-indigo-600 font-bold uppercase tracking-widest border-b-2 border-indigo-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: false
    },

    creative_elegant: {
        id: 'creative_elegant',
        name: 'Creative Elegant',
        category: 'Creative',
        container: 'max-w-4xl mx-auto shadow-2xl',
        layout: 'sidebar-left',
        colors: {
            primary: '#7c2d12',
            secondary: '#92400e',
            accent: '#d97706',
            text: '#451a03',
            background: '#fefcfb'
        },
        typography: {
            fontFamily: 'Playfair Display, serif',
            nameSize: 'text-5xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-amber-50 border-4 border-amber-200 p-8 rounded-lg mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-amber-700 font-bold italic text-xl border-b-2 border-amber-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: false
    },

    creative_retro: {
        id: 'creative_retro',
        name: 'Creative Retro',
        category: 'Creative',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'two-column',
        colors: {
            primary: '#9333ea',
            secondary: '#7e22ce',
            accent: '#a855f7',
            text: '#581c87',
            background: '#faf5ff'
        },
        typography: {
            fontFamily: 'Courier New, monospace',
            nameSize: 'text-4xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-purple-200 border-8 border-purple-400 p-6 mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-purple-700 font-bold font-mono uppercase tracking-wide border-b-3 border-purple-400 pb-2',
            content: 'space-y-4 font-mono',
            border: true
        },
        atsCompatible: false
    },

    // ========== PROFESSIONAL TEMPLATES (10) ==========
    professional_classic: {
        id: 'professional_classic',
        name: 'Professional Classic',
        category: 'Professional',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'single',
        colors: {
            primary: '#1e3a8a',
            secondary: '#1e40af',
            accent: '#3b82f6',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Times New Roman, serif',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'border-b-2 border-blue-800 pb-6 mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-blue-800 font-bold uppercase tracking-wide border-b border-blue-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    professional_corporate: {
        id: 'professional_corporate',
        name: 'Professional Corporate',
        category: 'Professional',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'sidebar-left',
        colors: {
            primary: '#374151',
            secondary: '#4b5563',
            accent: '#6b7280',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Arial, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-gray-50 p-6 border-l-4 border-gray-600 mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'text-gray-700 font-bold border-b border-gray-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    professional_formal: {
        id: 'professional_formal',
        name: 'Professional Formal',
        category: 'Professional',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'two-column',
        colors: {
            primary: '#0f172a',
            secondary: '#1e293b',
            accent: '#334155',
            text: '#0f172a',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Georgia, serif',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'text-center border-b-2 border-slate-300 pb-6 mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-slate-800 font-bold border-b border-slate-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    professional_business: {
        id: 'professional_business',
        name: 'Professional Business',
        category: 'Professional',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'sidebar-right',
        colors: {
            primary: '#1f2937',
            secondary: '#374151',
            accent: '#4b5563',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Helvetica, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-gray-100 p-6 border-t-4 border-gray-800 mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-gray-800 font-bold uppercase text-sm tracking-wide border-b border-gray-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    professional_executive: {
        id: 'professional_executive',
        name: 'Professional Executive',
        category: 'Professional',
        container: 'max-w-4xl mx-auto shadow-xl',
        layout: 'single',
        colors: {
            primary: '#701a75',
            secondary: '#86198f',
            accent: '#a21caf',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Times New Roman, serif',
            nameSize: 'text-4xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'border-b-3 border-purple-800 pb-6 mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-purple-800 font-bold uppercase tracking-wide border-b border-purple-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    professional_standard: {
        id: 'professional_standard',
        name: 'Professional Standard',
        category: 'Professional',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'sidebar-left',
        colors: {
            primary: '#0369a1',
            secondary: '#0284c7',
            accent: '#0ea5e9',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Arial, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-sky-50 p-6 border-l-4 border-sky-600 mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'text-sky-700 font-bold border-b border-sky-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    professional_traditional: {
        id: 'professional_traditional',
        name: 'Professional Traditional',
        category: 'Professional',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'two-column',
        colors: {
            primary: '#7f1d1d',
            secondary: '#991b1b',
            accent: '#b91c1c',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Times New Roman, serif',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'border-b-2 border-red-800 pb-6 mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-red-800 font-bold border-b border-red-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    professional_modern: {
        id: 'professional_modern',
        name: 'Professional Modern',
        category: 'Professional',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'sidebar-right',
        colors: {
            primary: '#059669',
            secondary: '#047857',
            accent: '#10b981',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'system-ui, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-emerald-50 p-6 border-l-4 border-emerald-600 mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'text-emerald-700 font-bold border-b border-emerald-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    professional_clean: {
        id: 'professional_clean',
        name: 'Professional Clean',
        category: 'Professional',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'single',
        colors: {
            primary: '#0c4a6e',
            secondary: '#075985',
            accent: '#0369a1',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Helvetica, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'border-b border-sky-300 pb-6 mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'text-sky-800 font-semibold border-b border-sky-200 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    professional_simple: {
        id: 'professional_simple',
        name: 'Professional Simple',
        category: 'Professional',
        container: 'max-w-4xl mx-auto',
        layout: 'single',
        colors: {
            primary: '#1f2937',
            secondary: '#374151',
            accent: '#4b5563',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Arial, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-lg',
            headingSize: 'text-base',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'pb-6 mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'text-gray-800 font-semibold mb-4',
            content: 'space-y-4',
            border: false
        },
        atsCompatible: true
    },

    // ========== EXECUTIVE TEMPLATES (5) ==========
    executive_luxury: {
        id: 'executive_luxury',
        name: 'Executive Luxury',
        category: 'Executive',
        container: 'max-w-4xl mx-auto shadow-2xl',
        layout: 'single',
        colors: {
            primary: '#1a202c',
            secondary: '#2d3748',
            accent: '#4a5568',
            text: '#1a202c',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Playfair Display, serif',
            nameSize: 'text-5xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-base'
        },
        spacing: {
            container: 'p-12',
            section: 'mb-12',
            item: 'mb-6'
        },
        header: {
            style: 'border-b-4 border-gray-800 pb-8 mb-12',
            alignment: 'center'
        },
        sections: {
            title: 'text-gray-800 font-bold text-2xl border-b-2 border-gray-300 pb-4 mb-6',
            content: 'space-y-6',
            border: true
        },
        atsCompatible: true
    },

    executive_premium: {
        id: 'executive_premium',
        name: 'Executive Premium',
        category: 'Executive',
        container: 'max-w-4xl mx-auto shadow-xl',
        layout: 'sidebar-left',
        colors: {
            primary: '#92400e',
            secondary: '#b45309',
            accent: '#d97706',
            text: '#1f2937',
            background: '#fffbeb'
        },
        typography: {
            fontFamily: 'Times New Roman, serif',
            nameSize: 'text-4xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-base'
        },
        spacing: {
            container: 'p-10',
            section: 'mb-10',
            item: 'mb-5'
        },
        header: {
            style: 'bg-amber-50 border-4 border-amber-200 p-8 mb-10',
            alignment: 'center'
        },
        sections: {
            title: 'text-amber-800 font-bold text-xl border-b-2 border-amber-300 pb-3',
            content: 'space-y-5',
            border: true
        },
        atsCompatible: true
    },

    executive_elite: {
        id: 'executive_elite',
        name: 'Executive Elite',
        category: 'Executive',
        container: 'max-w-4xl mx-auto shadow-2xl',
        layout: 'two-column',
        colors: {
            primary: '#581c87',
            secondary: '#6b21a8',
            accent: '#7c3aed',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Georgia, serif',
            nameSize: 'text-4xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-base'
        },
        spacing: {
            container: 'p-10',
            section: 'mb-10',
            item: 'mb-5'
        },
        header: {
            style: 'bg-purple-100 border-t-8 border-purple-700 p-8 mb-10',
            alignment: 'center'
        },
        sections: {
            title: 'text-purple-800 font-bold text-xl border-b-2 border-purple-300 pb-3',
            content: 'space-y-5',
            border: true
        },
        atsCompatible: true
    },

    executive_distinguished: {
        id: 'executive_distinguished',
        name: 'Executive Distinguished',
        category: 'Executive',
        container: 'max-w-4xl mx-auto shadow-xl',
        layout: 'sidebar-right',
        colors: {
            primary: '#0f172a',
            secondary: '#1e293b',
            accent: '#334155',
            text: '#0f172a',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Times New Roman, serif',
            nameSize: 'text-4xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-base'
        },
        spacing: {
            container: 'p-10',
            section: 'mb-10',
            item: 'mb-5'
        },
        header: {
            style: 'border-b-4 border-slate-800 pb-8 mb-10',
            alignment: 'center'
        },
        sections: {
            title: 'text-slate-800 font-bold text-xl border-b-2 border-slate-300 pb-3',
            content: 'space-y-5',
            border: true
        },
        atsCompatible: true
    },

    executive_prestige: {
        id: 'executive_prestige',
        name: 'Executive Prestige',
        category: 'Executive',
        container: 'max-w-4xl mx-auto shadow-2xl',
        layout: 'single',
        colors: {
            primary: '#7f1d1d',
            secondary: '#991b1b',
            accent: '#b91c1c',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Playfair Display, serif',
            nameSize: 'text-5xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-base'
        },
        spacing: {
            container: 'p-12',
            section: 'mb-12',
            item: 'mb-6'
        },
        header: {
            style: 'bg-red-50 border-l-8 border-red-800 p-8 mb-12',
            alignment: 'left'
        },
        sections: {
            title: 'text-red-800 font-bold text-2xl border-b-2 border-red-300 pb-4',
            content: 'space-y-6',
            border: true
        },
        atsCompatible: true
    },

    // ========== TECH TEMPLATES (5) ==========
    tech_developer: {
        id: 'tech_developer',
        name: 'Tech Developer',
        category: 'Tech',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'sidebar-left',
        colors: {
            primary: '#065f46',
            secondary: '#047857',
            accent: '#10b981',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Fira Code, monospace',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-emerald-50 border-l-6 border-emerald-600 p-6 mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'text-emerald-700 font-mono font-bold border-b border-emerald-300 pb-2',
            content: 'space-y-4 font-mono text-sm',
            border: true
        },
        atsCompatible: true
    },

    tech_software: {
        id: 'tech_software',
        name: 'Tech Software',
        category: 'Tech',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'two-column',
        colors: {
            primary: '#1e40af',
            secondary: '#1d4ed8',
            accent: '#3b82f6',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Source Code Pro, monospace',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-blue-50 border-t-4 border-blue-600 p-6 mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-blue-700 font-mono font-bold uppercase tracking-wide border-b border-blue-300 pb-2',
            content: 'space-y-4 font-mono',
            border: true
        },
        atsCompatible: true
    },

    tech_engineer: {
        id: 'tech_engineer',
        name: 'Tech Engineer',
        category: 'Tech',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'sidebar-right',
        colors: {
            primary: '#7c2d12',
            secondary: '#9a3412',
            accent: '#ea580c',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'JetBrains Mono, monospace',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-orange-50 border-r-6 border-orange-600 p-6 mb-8',
            alignment: 'right'
        },
        sections: {
            title: 'text-orange-700 font-mono font-bold border-b border-orange-300 pb-2',
            content: 'space-y-4 font-mono',
            border: true
        },
        atsCompatible: true
    },

    tech_startup: {
        id: 'tech_startup',
        name: 'Tech Startup',
        category: 'Tech',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'single',
        colors: {
            primary: '#7c3aed',
            secondary: '#8b5cf6',
            accent: '#a78bfa',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Monaco, monospace',
            nameSize: 'text-4xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-purple-50 border-l-8 border-purple-600 p-6 mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'text-purple-700 font-mono font-bold border-b-2 border-purple-300 pb-2',
            content: 'space-y-4 font-mono',
            border: true
        },
        atsCompatible: true
    },

    tech_data: {
        id: 'tech_data',
        name: 'Tech Data Science',
        category: 'Tech',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'sidebar-left',
        colors: {
            primary: '#0c4a6e',
            secondary: '#0369a1',
            accent: '#0ea5e9',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Consolas, monospace',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-sky-50 border-b-4 border-sky-600 p-6 mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-sky-700 font-mono font-bold uppercase tracking-wide border-b border-sky-300 pb-2',
            content: 'space-y-4 font-mono',
            border: true
        },
        atsCompatible: true
    },

    // ========== FINANCE TEMPLATES (5) ==========
    finance_analyst: {
        id: 'finance_analyst',
        name: 'Finance Analyst',
        category: 'Finance',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'single',
        colors: {
            primary: '#1e3a8a',
            secondary: '#1e40af',
            accent: '#3b82f6',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Times New Roman, serif',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'border-b-3 border-blue-800 pb-6 mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-blue-800 font-bold uppercase tracking-wide border-b border-blue-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    finance_banking: {
        id: 'finance_banking',
        name: 'Finance Banking',
        category: 'Finance',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'sidebar-right',
        colors: {
            primary: '#0f172a',
            secondary: '#1e293b',
            accent: '#334155',
            text: '#0f172a',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Georgia, serif',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-slate-50 border-t-4 border-slate-800 p-6 mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-slate-800 font-bold border-b border-slate-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    finance_investment: {
        id: 'finance_investment',
        name: 'Finance Investment',
        category: 'Finance',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'two-column',
        colors: {
            primary: '#7f1d1d',
            secondary: '#991b1b',
            accent: '#dc2626',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Arial, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-red-50 border-l-4 border-red-800 p-6 mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'text-red-800 font-bold border-b border-red-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    finance_accounting: {
        id: 'finance_accounting',
        name: 'Finance Accounting',
        category: 'Finance',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'sidebar-left',
        colors: {
            primary: '#374151',
            secondary: '#4b5563',
            accent: '#6b7280',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Helvetica, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-gray-50 p-6 border-l-4 border-gray-600 mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'text-gray-700 font-bold border-b border-gray-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    finance_corporate: {
        id: 'finance_corporate',
        name: 'Finance Corporate',
        category: 'Finance',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'single',
        colors: {
            primary: '#059669',
            secondary: '#047857',
            accent: '#10b981',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Times New Roman, serif',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'border-b-2 border-emerald-600 pb-6 mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-emerald-700 font-bold border-b border-emerald-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    // ========== LEGAL TEMPLATES (5) ==========
    legal_attorney: {
        id: 'legal_attorney',
        name: 'Legal Attorney',
        category: 'Legal',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'single',
        colors: {
            primary: '#1a202c',
            secondary: '#2d3748',
            accent: '#4a5568',
            text: '#1a202c',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Times New Roman, serif',
            nameSize: 'text-4xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-10',
            section: 'mb-10',
            item: 'mb-5'
        },
        header: {
            style: 'border-b-4 border-gray-800 pb-8 mb-10',
            alignment: 'center'
        },
        sections: {
            title: 'text-gray-800 font-bold text-xl border-b-2 border-gray-300 pb-3',
            content: 'space-y-5',
            border: true
        },
        atsCompatible: true
    },

    legal_corporate: {
        id: 'legal_corporate',
        name: 'Legal Corporate',
        category: 'Legal',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'sidebar-left',
        colors: {
            primary: '#7f1d1d',
            secondary: '#991b1b',
            accent: '#b91c1c',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Georgia, serif',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-red-50 border-l-4 border-red-800 p-6 mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'text-red-800 font-bold border-b border-red-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    legal_counsel: {
        id: 'legal_counsel',
        name: 'Legal Counsel',
        category: 'Legal',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'two-column',
        colors: {
            primary: '#1e3a8a',
            secondary: '#1e40af',
            accent: '#3b82f6',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Times New Roman, serif',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'border-b-3 border-blue-800 pb-6 mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-blue-800 font-bold uppercase tracking-wide border-b border-blue-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    legal_paralegal: {
        id: 'legal_paralegal',
        name: 'Legal Paralegal',
        category: 'Legal',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'sidebar-right',
        colors: {
            primary: '#374151',
            secondary: '#4b5563',
            accent: '#6b7280',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Arial, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-gray-50 p-6 border-t-4 border-gray-600 mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-gray-700 font-bold border-b border-gray-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    legal_judge: {
        id: 'legal_judge',
        name: 'Legal Judge',
        category: 'Legal',
        container: 'max-w-4xl mx-auto shadow-xl',
        layout: 'single',
        colors: {
            primary: '#581c87',
            secondary: '#6b21a8',
            accent: '#7c3aed',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Playfair Display, serif',
            nameSize: 'text-4xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-base'
        },
        spacing: {
            container: 'p-10',
            section: 'mb-10',
            item: 'mb-5'
        },
        header: {
            style: 'border-b-4 border-purple-800 pb-8 mb-10',
            alignment: 'center'
        },
        sections: {
            title: 'text-purple-800 font-bold text-xl border-b-2 border-purple-300 pb-3',
            content: 'space-y-5',
            border: true
        },
        atsCompatible: true
    },

    // ========== FRESHERS TEMPLATES (5) ==========
    freshers_graduate: {
        id: 'freshers_graduate',
        name: 'Freshers Graduate',
        category: 'Freshers',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'single',
        colors: {
            primary: '#059669',
            secondary: '#047857',
            accent: '#10b981',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'system-ui, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-lg',
            headingSize: 'text-base',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-emerald-50 p-6 border-l-4 border-emerald-600 mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'text-emerald-700 font-bold border-b border-emerald-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    freshers_student: {
        id: 'freshers_student',
        name: 'Freshers Student',
        category: 'Freshers',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'sidebar-left',
        colors: {
            primary: '#2563eb',
            secondary: '#1d4ed8',
            accent: '#3b82f6',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Arial, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-lg',
            headingSize: 'text-base',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-blue-50 p-6 border-t-4 border-blue-600 mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-blue-700 font-bold border-b border-blue-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    freshers_intern: {
        id: 'freshers_intern',
        name: 'Freshers Intern',
        category: 'Freshers',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'two-column',
        colors: {
            primary: '#7c3aed',
            secondary: '#6d28d9',
            accent: '#8b5cf6',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'system-ui, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-lg',
            headingSize: 'text-base',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-purple-50 border-l-4 border-purple-600 p-6 mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'text-purple-700 font-bold border-b border-purple-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    freshers_entry: {
        id: 'freshers_entry',
        name: 'Freshers Entry Level',
        category: 'Freshers',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'sidebar-right',
        colors: {
            primary: '#ea580c',
            secondary: '#dc2626',
            accent: '#f97316',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Helvetica, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-lg',
            headingSize: 'text-base',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-orange-50 border-r-4 border-orange-600 p-6 mb-8',
            alignment: 'right'
        },
        sections: {
            title: 'text-orange-700 font-bold border-b border-orange-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    freshers_college: {
        id: 'freshers_college',
        name: 'Freshers College',
        category: 'Freshers',
        container: 'max-w-4xl mx-auto',
        layout: 'single',
        colors: {
            primary: '#1f2937',
            secondary: '#374151',
            accent: '#4b5563',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Arial, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-lg',
            headingSize: 'text-base',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'border-b border-gray-300 pb-6 mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'text-gray-800 font-semibold border-b border-gray-200 pb-2',
            content: 'space-y-4',
            border: false
        },
        atsCompatible: true
    },

    // ========== DESIGNERS TEMPLATES (5) ==========
    designers_creative: {
        id: 'designers_creative',
        name: 'Designers Creative',
        category: 'Designers',
        container: 'max-w-4xl mx-auto shadow-2xl',
        layout: 'sidebar-left',
        colors: {
            primary: '#ec4899',
            secondary: '#db2777',
            accent: '#f472b6',
            text: '#1f2937',
            background: '#fdf2f8'
        },
        typography: {
            fontFamily: 'Montserrat, sans-serif',
            nameSize: 'text-4xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-gradient-to-r from-pink-500 to-rose-500 text-white p-6 rounded-lg mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-pink-600 font-bold text-lg border-b-2 border-pink-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: false
    },

    designers_portfolio: {
        id: 'designers_portfolio',
        name: 'Designers Portfolio',
        category: 'Designers',
        container: 'max-w-4xl mx-auto shadow-xl',
        layout: 'two-column',
        colors: {
            primary: '#7c3aed',
            secondary: '#6d28d9',
            accent: '#8b5cf6',
            text: '#1f2937',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Poppins, sans-serif',
            nameSize: 'text-4xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-purple-100 border-4 border-purple-300 p-6 rounded-xl mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-purple-700 font-bold text-xl border-b-3 border-purple-400 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: false
    },

    designers_ux: {
        id: 'designers_ux',
        name: 'Designers UX/UI',
        category: 'Designers',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'sidebar-right',
        colors: {
            primary: '#06b6d4',
            secondary: '#0891b2',
            accent: '#22d3ee',
            text: '#0f172a',
            background: '#ffffff'
        },
        typography: {
            fontFamily: 'Inter, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-cyan-50 border-b-4 border-cyan-500 p-6 mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-cyan-600 font-bold border-b border-cyan-300 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    designers_graphic: {
        id: 'designers_graphic',
        name: 'Designers Graphic',
        category: 'Designers',
        container: 'max-w-4xl mx-auto shadow-2xl',
        layout: 'single',
        colors: {
            primary: '#f59e0b',
            secondary: '#d97706',
            accent: '#fbbf24',
            text: '#92400e',
            background: '#fffbeb'
        },
        typography: {
            fontFamily: 'Oswald, sans-serif',
            nameSize: 'text-4xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-8 rounded-xl mb-8',
            alignment: 'center'
        },
        sections: {
            title: 'text-amber-700 font-bold text-2xl border-b-4 border-amber-400 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: false
    },

    designers_web: {
        id: 'designers_web',
        name: 'Designers Web',
        category: 'Designers',
        container: 'max-w-4xl mx-auto shadow-lg',
        layout: 'sidebar-left',
        colors: {
            primary: '#10b981',
            secondary: '#059669',
            accent: '#34d399',
            text: '#065f46',
            background: '#ecfdf5'
        },
        typography: {
            fontFamily: 'Roboto, sans-serif',
            nameSize: 'text-3xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-sm'
        },
        spacing: {
            container: 'p-8',
            section: 'mb-8',
            item: 'mb-4'
        },
        header: {
            style: 'bg-emerald-100 border-l-8 border-emerald-600 p-6 mb-8',
            alignment: 'left'
        },
        sections: {
            title: 'text-emerald-700 font-bold border-b-2 border-emerald-400 pb-2',
            content: 'space-y-4',
            border: true
        },
        atsCompatible: true
    },

    // ========== NEW POPULAR TEMPLATES ========== 
    canva_inspired: {
        id: 'canva_inspired',
        name: 'Canva Inspired',
        category: 'Creative',
        container: 'max-w-4xl mx-auto shadow-2xl bg-gradient-to-br from-white to-blue-100 rounded-xl',
        layout: 'two-column',
        colors: {
            primary: '#2563eb',
            secondary: '#6366f1',
            accent: '#818cf8',
            text: '#1e293b',
            background: '#f8fafc'
        },
        typography: {
            fontFamily: 'Montserrat, Inter, sans-serif',
            nameSize: 'text-5xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-base'
        },
        spacing: {
            container: 'p-12',
            section: 'mb-10',
            item: 'mb-5'
        },
        header: {
            style: 'bg-blue-100 p-10 rounded-xl mb-10 border-b-4 border-blue-600',
            alignment: 'center'
        },
        sections: {
            title: 'uppercase tracking-wide text-blue-700',
            content: 'space-y-5',
            border: true
        },
        atsCompatible: true
    },

    novoresume_modern: {
        id: 'novoresume_modern',
        name: 'Novoresume Modern',
        category: 'Modern',
        container: 'max-w-4xl mx-auto shadow-2xl bg-gradient-to-br from-white to-gray-100 rounded-xl',
        layout: 'sidebar-left',
        colors: {
            primary: '#0ea5e9',
            secondary: '#0369a1',
            accent: '#38bdf8',
            text: '#0f172a',
            background: '#f0f9ff'
        },
        typography: {
            fontFamily: 'Lato, Inter, sans-serif',
            nameSize: 'text-4xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-base'
        },
        spacing: {
            container: 'p-10',
            section: 'mb-10',
            item: 'mb-5'
        },
        header: {
            style: 'bg-blue-50 p-8 rounded-xl mb-10 border-b-4 border-blue-400',
            alignment: 'left'
        },
        sections: {
            title: 'font-bold text-blue-700 border-b-2 border-blue-200 pb-2',
            content: 'space-y-5',
            border: true
        },
        atsCompatible: true
    },

    zety_professional: {
        id: 'zety_professional',
        name: 'Zety Professional',
        category: 'Professional',
        container: 'max-w-4xl mx-auto shadow-2xl bg-gradient-to-br from-white to-gray-200 rounded-xl',
        layout: 'single',
        colors: {
            primary: '#1e293b',
            secondary: '#64748b',
            accent: '#3b82f6',
            text: '#0f172a',
            background: '#f3f4f6'
        },
        typography: {
            fontFamily: 'Nunito, Arial, sans-serif',
            nameSize: 'text-4xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-base'
        },
        spacing: {
            container: 'p-10',
            section: 'mb-10',
            item: 'mb-5'
        },
        header: {
            style: 'border-b-4 border-blue-600 pb-8 mb-10',
            alignment: 'left'
        },
        sections: {
            title: 'uppercase tracking-wide text-blue-700',
            content: 'space-y-5',
            border: true
        },
        atsCompatible: true
    },

    // ========== REDESIGN EXISTING TEMPLATES ========== 
    modern_professional: {
        ...templateStyles.modern_professional,
        container: 'max-w-4xl mx-auto shadow-2xl bg-gradient-to-br from-white to-blue-50 rounded-xl',
        typography: {
            fontFamily: 'Inter, Lato, system-ui, sans-serif',
            nameSize: 'text-5xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-base'
        },
        header: {
            style: 'border-b-4 border-blue-600 pb-8 mb-10',
            alignment: 'left'
        },
        sections: {
            title: 'uppercase tracking-wide text-blue-700',
            content: 'space-y-5',
            border: true
        }
    },
    minimalist_pure: {
        ...templateStyles.minimalist_pure,
        container: 'max-w-4xl mx-auto shadow-xl bg-gradient-to-br from-white to-gray-50 rounded-xl',
        typography: {
            fontFamily: 'Helvetica, Arial, sans-serif',
            nameSize: 'text-4xl',
            titleSize: 'text-xl',
            headingSize: 'text-lg',
            bodySize: 'text-base'
        },
        header: {
            style: 'text-center mb-12 border-b-2 border-gray-300 pb-6',
            alignment: 'center'
        },
        sections: {
            title: 'uppercase tracking-widest text-xs mb-6 text-gray-700',
            content: 'space-y-5',
            border: true
        }
    },
    executive_leader: {
        ...templateStyles.executive_leader,
        container: 'max-w-4xl mx-auto shadow-2xl bg-gradient-to-br from-white to-gray-100 rounded-xl',
        typography: {
            fontFamily: 'Georgia, serif',
            nameSize: 'text-5xl',
            titleSize: 'text-2xl',
            headingSize: 'text-xl',
            bodySize: 'text-base'
        },
        header: {
            style: 'border-b-4 border-gray-400 pb-8 mb-10',
            alignment: 'center'
        },
        sections: {
            title: 'uppercase tracking-wide text-gray-700',
            content: 'space-y-5',
            border: true
        }
    }
};

// Export template categories for easy filtering
export const templateCategories = {
    modern: Object.values(templateStyles).filter(t => t.category === 'Modern'),
    minimalist: Object.values(templateStyles).filter(t => t.category === 'Minimalist'),
    creative: Object.values(templateStyles).filter(t => t.category === 'Creative'),
    professional: Object.values(templateStyles).filter(t => t.category === 'Professional'),
    executive: Object.values(templateStyles).filter(t => t.category === 'Executive'),
    tech: Object.values(templateStyles).filter(t => t.category === 'Tech'),
    finance: Object.values(templateStyles).filter(t => t.category === 'Finance'),
    legal: Object.values(templateStyles).filter(t => t.category === 'Legal'),
    freshers: Object.values(templateStyles).filter(t => t.category === 'Freshers'),
    designers: Object.values(templateStyles).filter(t => t.category === 'Designers')
};

// Get ATS-compatible templates
export const atsCompatibleTemplates = Object.values(templateStyles).filter(t => t.atsCompatible);

// Get templates by layout type
export const templatesByLayout = {
    single: Object.values(templateStyles).filter(t => t.layout === 'single'),
    sidebarLeft: Object.values(templateStyles).filter(t => t.layout === 'sidebar-left'),
    sidebarRight: Object.values(templateStyles).filter(t => t.layout === 'sidebar-right'),
    twoColumn: Object.values(templateStyles).filter(t => t.layout === 'two-column')
};

export default templateStyles;
