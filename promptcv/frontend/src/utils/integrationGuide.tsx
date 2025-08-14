// Integration guide for the new template engine
// This file shows how to integrate the 50 template system into Builder.tsx

import React from 'react';
import { templateUtils } from '../utils/templateUtils';
import TemplateSelector from '../components/TemplateSelector';
import ResumeTemplate from '../components/ResumeTemplate';

// STEP 1: Replace the old templates array in Builder.tsx with this:
export const integrationSteps = {
    // Replace this old code:
    oldTemplatesArray: `
    const templates = [
        { id: 'modern', name: 'Modern Professional', color: 'bg-blue-500', textColor: 'text-blue-600' },
        // ... other 8 templates
    ];
  `,

    // With this new code:
    newTemplatesArray: `
    import { templateUtils } from '../utils/templateUtils';
    
    // Get all available templates
    const availableTemplates = templateUtils.getAllTemplateIds();
    
    // Or get templates for display in selector
    const templateOptions = Object.values(templateStyles).map(template => ({
      id: template.id,
      name: template.name,
      category: template.category,
      layout: template.layout,
      atsCompatible: template.atsCompatible,
      color: template.colors.primary,
      textColor: template.colors.text
    }));
  `,

    // STEP 2: Update template selection logic
    templateSelection: `
    // In Builder.tsx, update the selectedTemplate state:
    const [selectedTemplate, setSelectedTemplate] = useState('modern_professional');
    
    // Add template selector in the UI:
    {showTemplateSelector && (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-auto">
          <div className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Choose Your Template</h2>
              <button
                onClick={() => setShowTemplateSelector(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <TemplateSelector
              selectedTemplate={selectedTemplate}
              onTemplateSelect={(templateId) => {
                setSelectedTemplate(templateId);
                setShowTemplateSelector(false);
              }}
            />
          </div>
        </div>
      </div>
    )}
  `,

    // STEP 3: Replace the resume rendering logic
    resumeRendering: `
    // Replace all the old template JSX with this single component:
    <div ref={resumeRef} className="resume-container">
      <ResumeTemplate
        resumeData={resumeData}
        templateStyle={templateUtils.getTemplate(selectedTemplate)}
      />
    </div>
  `,

    // STEP 4: Update PDF generation
    pdfGeneration: `
    const downloadPDF = async () => {
        if (!resumeRef.current) return;
        
        setIsGeneratingPreview(true);
        try {
            // Use the new template engine for PDF generation
            const element = resumeRef.current;
            
            // Apply PDF-optimized styles temporarily
            const originalStyles = element.style.cssText;
            element.style.cssText += 'background: white; padding: 20px;';
            
            const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                backgroundColor: '#ffffff',
                logging: false,
                onclone: (clonedDoc) => {
                    // Remove any animations or transitions for PDF
                    const clonedElement = clonedDoc.querySelector('.resume-container');
                    if (clonedElement) {
                        clonedElement.style.animation = 'none';
                        clonedElement.style.transition = 'none';
                    }
                }
            });
            
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });
            
            const imgWidth = 210;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            
            pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, imgWidth, imgHeight);
            
            // Restore original styles
            element.style.cssText = originalStyles;
            
            pdf.save(\`\${resumeData.personalInfo.fullName || 'Resume'}.pdf\`);
        } catch (error) {
            console.error('Error generating PDF:', error);
        } finally {
            setIsGeneratingPreview(false);
        }
    };
  `
};

// Quick integration helper component
export const QuickIntegrationExample: React.FC = () => {
    return (
        <div className="p-6 bg-gray-50 rounded-lg">
            <h3 className="text-xl font-bold mb-4">🚀 Quick Integration Steps</h3>

            <div className="space-y-4">
                <div className="bg-white p-4 rounded border-l-4 border-blue-500">
                    <h4 className="font-semibold text-blue-700">Step 1: Import Components</h4>
                    <code className="text-sm bg-gray-100 p-2 rounded block mt-2">
                        {`import TemplateSelector from '../components/TemplateSelector';
import ResumeTemplate from '../components/ResumeTemplate';
import { templateUtils } from '../utils/templateUtils';`}
                    </code>
                </div>

                <div className="bg-white p-4 rounded border-l-4 border-green-500">
                    <h4 className="font-semibold text-green-700">Step 2: Update State</h4>
                    <code className="text-sm bg-gray-100 p-2 rounded block mt-2">
                        {`const [selectedTemplate, setSelectedTemplate] = useState('modern_professional');`}
                    </code>
                </div>

                <div className="bg-white p-4 rounded border-l-4 border-purple-500">
                    <h4 className="font-semibold text-purple-700">Step 3: Replace Template Grid</h4>
                    <p className="text-sm text-gray-600 mt-2">
                        Replace the old template selection grid with the new TemplateSelector component
                    </p>
                </div>

                <div className="bg-white p-4 rounded border-l-4 border-orange-500">
                    <h4 className="font-semibold text-orange-700">Step 4: Update Resume Rendering</h4>
                    <code className="text-sm bg-gray-100 p-2 rounded block mt-2">
                        {`<ResumeTemplate 
  resumeData={resumeData}
  templateStyle={templateUtils.getTemplate(selectedTemplate)}
/>`}
                    </code>
                </div>
            </div>

            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded">
                <h4 className="font-semibold text-yellow-800">⚠️ Important Notes</h4>
                <ul className="text-sm text-yellow-700 mt-2 space-y-1">
                    <li>• Backup your current Builder.tsx before making changes</li>
                    <li>• Test PDF generation with different templates</li>
                    <li>• ATS-compatible templates work better for PDF export</li>
                    <li>• The new system is fully backward compatible</li>
                </ul>
            </div>
        </div>
    );
};

export default integrationSteps;
