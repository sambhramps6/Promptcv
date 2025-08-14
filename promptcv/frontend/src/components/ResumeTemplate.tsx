import React from 'react';

interface ResumeData {
    personalInfo: {
        fullName: string;
        email: string;
        phone: string;
        address: string;
        summary: string;
        profilePicture?: string;
        linkedin?: string;
        website?: string;
    };
    experience: Array<{
        title: string;
        company: string;
        duration: string;
        description: string;
    }>;
    education: Array<{
        degree: string;
        institution: string;
        year: string;
        gpa?: string;
    }>;
    skills: Array<{
        id?: string;
        name: string;
        level?: string;
    } | string>;
    projects: Array<{
        name: string;
        description: string;
        technologies?: string;
        link?: string;
    }>;
}

interface TemplateStyle {
    id: string;
    name: string;
    category: string;
    container: string;
    layout: 'single' | 'sidebar-left' | 'sidebar-right' | 'two-column';
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        text: string;
        background: string;
    };
    typography: {
        fontFamily: string;
        nameSize: string;
        titleSize: string;
        headingSize: string;
        bodySize: string;
    };
    spacing: {
        container: string;
        section: string;
        item: string;
    };
    header: {
        style: string;
        alignment: 'left' | 'center' | 'right';
        background?: string;
    };
    sections: {
        title: string;
        content: string;
        border?: string;
    };
    atsCompatible: boolean;
}

interface ResumeTemplateProps {
    resumeData: ResumeData;
    templateStyle: TemplateStyle;
}

const ResumeTemplate: React.FC<ResumeTemplateProps> = ({ resumeData, templateStyle }) => {
    // Section icons for business clarity
    const getSectionIcon = (title: string) => {
        switch (title.toLowerCase()) {
            case 'professional summary':
            case 'summary':
                return '📝';
            case 'professional experience':
            case 'experience':
            case 'work experience':
                return '💼';
            case 'education':
                return '🎓';
            case 'skills':
                return '⚡';
            case 'projects':
                return '🚀';
            default:
                return '📄';
        }
    };
    const { colors, typography, spacing, header, sections, layout } = templateStyle;

    // Enhanced business-standard header
    const renderHeader = () => (
        <header
            className={`${header.style} ${spacing.section} flex items-center ${header.alignment === 'center' ? 'justify-center text-center' : header.alignment === 'right' ? 'justify-end text-right' : 'justify-start text-left'}`}
            style={{
                backgroundColor: header.background || 'transparent',
                color: colors.text
            }}
        >
            {resumeData.personalInfo.profilePicture && (
                <img
                    src={resumeData.personalInfo.profilePicture}
                    alt="Profile"
                    className="w-20 h-20 rounded-full object-cover border-4 border-blue-200 shadow-md mr-6"
                />
            )}
            <div className="flex-1">
                <h1
                    className={`${typography.nameSize} font-bold mb-2 tracking-tight`}
                    style={{ color: colors.primary }}
                >
                    {resumeData.personalInfo.fullName || 'Your Name'}
                </h1>
                <p
                    className={`${typography.titleSize} font-semibold mb-2 text-gray-700`}
                    style={{ color: colors.secondary }}
                >
                    {resumeData.personalInfo.summary || 'Professional Title'}
                </p>
                <div className="flex flex-wrap gap-4 text-sm mt-2">
                    <span>📧 {resumeData.personalInfo.email || 'email@example.com'}</span>
                    <span>📱 {resumeData.personalInfo.phone || '(555) 123-4567'}</span>
                    <span>📍 {resumeData.personalInfo.address || 'City, State'}</span>
                    {resumeData.personalInfo.linkedin && <span>💼 {resumeData.personalInfo.linkedin}</span>}
                    {resumeData.personalInfo.website && <span>🌐 {resumeData.personalInfo.website}</span>}
                </div>
            </div>
        </header>
    );

    // Enhanced section rendering for business clarity
    const renderSection = (title: string, children: React.ReactNode) => (
        <section className={`${spacing.section} bg-white rounded-lg shadow p-8 mb-8 border border-gray-200`}>
            <h2
                className={`${sections.title} ${typography.headingSize} font-bold mb-4 border-b-2 pb-2 flex items-center gap-2`}
                style={{
                    color: colors.primary,
                    borderBottom: sections.border ? `2px solid ${colors.accent}` : 'none'
                }}
            >
                <span className="text-lg">{getSectionIcon(title)}</span>
                {title}
            </h2>
            <div className={sections.content}>
                {children}
            </div>
        </section>
    );

    const renderExperience = () => (
        renderSection("PROFESSIONAL EXPERIENCE",
            resumeData.experience && resumeData.experience.length > 0 ? (
                <div className="space-y-4">
                    {resumeData.experience.map((exp, index) => (
                        <div key={index} className={`${spacing.item} border-l-2 pl-4`} style={{ borderColor: colors.accent }}>
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="font-bold text-gray-900">{exp.title || 'Position Title'}</h3>
                                    <p className="font-semibold" style={{ color: colors.secondary }}>
                                        {exp.company || 'Company Name'}
                                    </p>
                                </div>
                                <span className="text-sm text-gray-600">{exp.duration || 'Duration'}</span>
                            </div>
                            {exp.description && (
                                <div className="text-sm text-gray-700">
                                    {exp.description.split('\n').map((line, i) => (
                                        <p key={i} className="mb-1">• {line}</p>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-gray-500 italic">Add your professional experience</p>
            )
        )
    );

    const renderEducation = () => (
        renderSection("EDUCATION",
            resumeData.education && resumeData.education.length > 0 ? (
                <div className="space-y-3">
                    {resumeData.education.map((edu, index) => (
                        <div key={index} className="border border-gray-200 p-3 rounded">
                            <h3 className="font-bold text-gray-900">{edu.degree || 'Degree'}</h3>
                            <p className="font-semibold" style={{ color: colors.secondary }}>
                                {edu.institution || 'Institution'}
                            </p>
                            <p className="text-sm text-gray-600">
                                {edu.year || 'Year'}
                                {edu.gpa && ` • GPA: ${edu.gpa}`}
                            </p>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-gray-500 italic">Add your educational background</p>
            )
        )
    );

    const renderSkills = () => (
        renderSection("SKILLS",
            resumeData.skills && resumeData.skills.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {resumeData.skills.map((skill, index) => (
                        <div key={index} className="border-l-2 pl-2" style={{ borderColor: colors.accent }}>
                            <p className="font-medium text-sm">
                                {typeof skill === 'string' ? skill : skill.name || 'Skill'}
                            </p>
                            {typeof skill === 'object' && skill.level && (
                                <p className="text-xs" style={{ color: colors.secondary }}>{skill.level}</p>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-gray-500 italic">Add your professional skills</p>
            )
        )
    );

    const renderProjects = () => (
        resumeData.projects && resumeData.projects.length > 0 && (
            renderSection("KEY PROJECTS",
                <div className="space-y-3">
                    {resumeData.projects.map((project, index) => (
                        <div key={index} className="border border-gray-200 p-3 rounded">
                            <h3 className="font-bold text-gray-900 text-sm">{project.name || 'Project Name'}</h3>
                            {project.description && (
                                <p className="text-sm text-gray-700 mb-2">{project.description}</p>
                            )}
                            {project.technologies && (
                                <p className="text-xs" style={{ color: colors.secondary }}>
                                    <strong>Technologies:</strong> {project.technologies}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            )
        )
    );

    const renderSummary = () => (
        resumeData.personalInfo.summary && (
            renderSection("PROFESSIONAL SUMMARY",
                <p className="text-gray-700 leading-relaxed text-justify">
                    {resumeData.personalInfo.summary}
                </p>
            )
        )
    );

    const renderSingleColumn = () => (
        <div className="space-y-6">
            {renderSummary()}
            {renderExperience()}
            {renderEducation()}
            {renderSkills()}
            {renderProjects()}
        </div>
    );

    const renderSidebarLayout = () => {
        const sidebarContent = (
            <div className="space-y-6">
                {renderSkills()}
                {renderEducation()}
            </div>
        );

        const mainContent = (
            <div className="space-y-6">
                {renderSummary()}
                {renderExperience()}
                {renderProjects()}
            </div>
        );

        return layout === 'sidebar-left' ? (
            <div className="grid grid-cols-3 gap-8">
                <div className="bg-gray-50 p-6 rounded">{sidebarContent}</div>
                <div className="col-span-2">{mainContent}</div>
            </div>
        ) : (
            <div className="grid grid-cols-3 gap-8">
                <div className="col-span-2">{mainContent}</div>
                <div className="bg-gray-50 p-6 rounded">{sidebarContent}</div>
            </div>
        );
    };

    const renderTwoColumn = () => (
        <div className="grid grid-cols-2 gap-8">
            <div className="space-y-6">
                {renderSummary()}
                {renderExperience()}
            </div>
            <div className="space-y-6">
                {renderSkills()}
                {renderEducation()}
                {renderProjects()}
            </div>
        </div>
    );

    const renderContent = () => {
        switch (layout) {
            case 'sidebar-left':
            case 'sidebar-right':
                return renderSidebarLayout();
            case 'two-column':
                return renderTwoColumn();
            default:
                return renderSingleColumn();
        }
    };

    return (
        <div
            className={`${templateStyle.container} bg-white text-black p-8`}
            style={{
                fontFamily: typography.fontFamily,
                pageBreakInside: 'avoid',
                minHeight: '29.7cm',
                width: '21cm',
                backgroundColor: colors.background,
                color: colors.text
            }}
        >
            {renderHeader()}
            {renderContent()}
        </div>
    );
};

export default ResumeTemplate;
