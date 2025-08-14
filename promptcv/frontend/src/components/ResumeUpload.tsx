import React, { useState } from 'react';
// Note: For production, you'd want to install and import pdfjs-dist for better PDF parsing
// import * as pdfjsLib from 'pdfjs-dist';

interface ResumeUploadProps {
    onResumeExtracted: (extractedData: any) => void;
}

// Extend window type to include mammoth
declare global {
    interface Window {
        mammoth?: any;
    }
}

function ResumeUpload({ onResumeExtracted }: ResumeUploadProps) {
    const [isUploading, setIsUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Check file type
        const allowedTypes = [
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'text/plain'
        ];

        if (!allowedTypes.includes(file.type)) {
            alert('Please upload a PDF, DOC, DOCX, or TXT file');
            return;
        }

        // Check file size (max 10MB)
        if (file.size > 10 * 1024 * 1024) {
            alert('File size should be less than 10MB');
            return;
        }

        setIsUploading(true);
        setUploadProgress(0);

        try {
            // Simulate progress
            const progressInterval = setInterval(() => {
                setUploadProgress(prev => {
                    if (prev >= 90) {
                        clearInterval(progressInterval);
                        return 90;
                    }
                    return prev + 10;
                });
            }, 200);

            const extractedData = await extractResumeContent(file);

            clearInterval(progressInterval);
            setUploadProgress(100);

            setTimeout(() => {
                onResumeExtracted(extractedData);
                setIsUploading(false);
                setUploadProgress(0);
            }, 500);

        } catch (error) {
            console.error('Error extracting resume:', error);
            alert('Error processing resume. Please try again.');
            setIsUploading(false);
            setUploadProgress(0);
        }
    };

    // Dynamically load Mammoth.js from CDN if not already loaded
    const loadMammothFromCDN = (): Promise<void> => {
        return new Promise((resolve, reject) => {
            if ((window as any).mammoth) {
                resolve();
                return;
            }
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.7.0/mammoth.browser.min.js';
            script.onload = () => resolve();
            script.onerror = () => reject(new Error('Failed to load Mammoth.js'));
            document.body.appendChild(script);
        });
    };

    const extractResumeContent = async (file: File): Promise<any> => {
        return new Promise((resolve) => {
            const reader = new FileReader();

            reader.onload = async (e) => {
                try {
                    let textContent = '';

                    if (file.type === 'application/pdf') {
                        // For PDF files, use binary text extraction from the actual file
                        textContent = await extractPDFText(e.target?.result as ArrayBuffer);

                        // If PDF extraction failed or returned minimal content, show warning
                        if (!textContent || textContent.length < 20) {
                            console.warn('PDF text extraction failed or returned minimal content');

                            // Show notification to user
                            const notification = document.createElement('div');
                            notification.className = 'fixed top-4 right-4 bg-yellow-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-2';
                            notification.innerHTML = `
                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                                </svg>
                                <span>Could not extract text from PDF. Using template data.</span>
                            `;
                            document.body.appendChild(notification);
                            setTimeout(() => {
                                if (notification.parentNode) {
                                    notification.parentNode.removeChild(notification);
                                }
                            }, 5000);

                            // Return dummy data with filename-based name
                            resolve(createDummyResumeData(file.name));
                            return;
                        }
                    } else if (file.type.includes('word')) {
                        // For Word documents, try to extract text using mammoth
                        try {
                            await loadMammothFromCDN();
                            if (window.mammoth) {
                                const result = await window.mammoth.extractRawText({ arrayBuffer: e.target?.result as ArrayBuffer });
                                textContent = result.value || '';
                            } else {
                                textContent = '';
                            }

                            // If Word extraction failed or returned minimal content, show warning
                            if (!textContent || textContent.length < 20) {
                                console.warn('Word text extraction failed or returned minimal content');

                                // Show notification to user
                                const notification = document.createElement('div');
                                notification.className = 'fixed top-4 right-4 bg-yellow-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-2';
                                notification.innerHTML = `
                                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                                    </svg>
                                    <span>Could not extract text from Word document. Using template data.</span>
                                `;
                                document.body.appendChild(notification);
                                setTimeout(() => {
                                    if (notification.parentNode) {
                                        notification.parentNode.removeChild(notification);
                                    }
                                }, 5000);

                                // Return dummy data with filename-based name
                                resolve(createDummyResumeData(file.name));
                                return;
                            }
                        } catch (wordError) {
                            console.error('Error loading/using mammoth:', wordError);
                            resolve(createDummyResumeData(file.name));
                            return;
                        }
                    } else {
                        // For text files
                        textContent = e.target?.result as string;
                    }

                    const extractedData = parseResumeContent(textContent);
                    resolve(extractedData);
                } catch (error) {
                    console.error('Error extracting content:', error);
                    // Return dummy data on error so user isn't stuck
                    resolve(createDummyResumeData(file.name));
                }
            };

            reader.onerror = () => {
                console.error('Error reading file');
                resolve(createDummyResumeData(file.name));
            };

            if (file.type === 'application/pdf' || file.type.includes('word')) {
                reader.readAsArrayBuffer(file);
            } else {
                reader.readAsText(file);
            }
        });
    };

    const extractPDFText = async (arrayBuffer: ArrayBuffer): Promise<string> => {
        try {
            const uint8Array = new Uint8Array(arrayBuffer);
            let text = '';
            let isInTextSection = false;
            let currentWord = '';

            for (let i = 0; i < uint8Array.length - 10; i++) {
                const char = String.fromCharCode(uint8Array[i]);

                // Look for PDF text operators
                const nextFewChars = String.fromCharCode(...uint8Array.slice(i, i + 3));

                if (nextFewChars === ' Tj' || nextFewChars === ' TJ') {
                    isInTextSection = false;
                    if (currentWord.trim()) {
                        text += currentWord + ' ';
                        currentWord = '';
                    }
                } else if (char === '(' && !isInTextSection) {
                    isInTextSection = true;
                    currentWord = '';
                } else if (char === ')' && isInTextSection) {
                    isInTextSection = false;
                    if (currentWord.trim()) {
                        text += currentWord + ' ';
                        currentWord = '';
                    }
                } else if (isInTextSection) {
                    if (char.match(/[a-zA-Z0-9@.\-\s]/)) {
                        currentWord += char;
                    }
                } else if (!isInTextSection && char.match(/[a-zA-Z0-9@.\-]/)) {
                    // Sometimes text appears outside parentheses
                    const nextChars = String.fromCharCode(...uint8Array.slice(i, i + 20));
                    if (nextChars.match(/[a-zA-Z]{3,}/)) {
                        let word = '';
                        let j = i;
                        while (j < uint8Array.length && String.fromCharCode(uint8Array[j]).match(/[a-zA-Z0-9@.\-\s]/)) {
                            word += String.fromCharCode(uint8Array[j]);
                            j++;
                        }
                        if (word.trim().length > 2) {
                            text += word.trim() + ' ';
                        }
                        i = j;
                    }
                }
            }

            // Clean up the extracted text
            text = text.replace(/\s+/g, ' ').trim();

            // Filter out common PDF artifacts
            const lines = text.split(' ').filter(word =>
                word.length > 1 &&
                !word.match(/^[0-9]+$/) &&
                !word.includes('obj') &&
                !word.includes('endobj') &&
                !word.includes('stream') &&
                !word.includes('endstream')
            );

            const cleanText = lines.join(' ');

            console.log('PDF extraction result length:', cleanText.length);
            console.log('First 200 chars:', cleanText.substring(0, 200));

            // Return extracted text if we got a reasonable amount, otherwise return empty string
            return cleanText.length > 50 ? cleanText : '';
        } catch (error) {
            console.error('Error extracting PDF text:', error);
            return '';
        }
    };


    const createDummyResumeData = (fileName: string) => {
        const name = fileName.replace(/\.[^/.]+$/, "").replace(/[_-]/g, ' ');
        return {
            personalInfo: {
                fullName: name || 'Uploaded Resume',
                email: 'user@email.com',
                phone: '(555) 123-4567',
                address: 'City, State',
                summary: 'Professional summary extracted from your uploaded resume.',
                profilePicture: undefined
            },
            experience: [{
                id: Math.random().toString(36).substr(2, 9),
                title: 'Position Title',
                company: 'Company Name',
                duration: '2020 - Present',
                description: 'Job responsibilities and achievements from your uploaded resume.'
            }],
            education: [{
                id: Math.random().toString(36).substr(2, 9),
                degree: 'Degree',
                institution: 'Institution Name',
                year: '2020',
                gpa: ''
            }],
            skills: [
                { id: '1', name: 'Skill 1', level: 'Advanced' },
                { id: '2', name: 'Skill 2', level: 'Intermediate' },
                { id: '3', name: 'Skill 3', level: 'Intermediate' }
            ],
            projects: []
        };
    };

    const parseResumeContent = (content: string): any => {
        if (!content || content.length < 10) {
            return createDummyResumeData('resume');
        }

        // Normalize text
        let textContent = content.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

        // Clean up extra whitespace but preserve structure
        textContent = textContent.replace(/\n\s*\n\s*\n/g, '\n\n').trim();

        // Enhanced extraction patterns
        const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/gi;
        const phoneRegex = /(\+?1[-.\s]?)?\(?([0-9]{3})\)?[-.\s]?([0-9]{3})[-.\s]?([0-9]{4})/g;

        // Extract emails
        const emailMatches = textContent.match(emailRegex);
        const email = emailMatches ? emailMatches[0] : '';

        // Extract phone numbers
        const phoneMatches = textContent.match(phoneRegex);
        const phone = phoneMatches ? phoneMatches[0] : '';

        // Enhanced name extraction
        const lines = textContent.split('\n').filter(line => line.trim());
        let fullName = '';

        // Look for name in first few lines
        for (let i = 0; i < Math.min(10, lines.length); i++) {
            const line = lines[i].trim();

            // Skip lines with email, phone, or common headers
            if (line.includes('@') ||
                line.match(/\d{3}[-.\s]?\d{3}[-.\s]?\d{4}/) ||
                line.toUpperCase().includes('RESUME') ||
                line.toUpperCase().includes('CURRICULUM') ||
                line.includes('http') ||
                line.length < 3 || line.length > 50) {
                continue;
            }

            // Check if it looks like a name
            const words = line.split(' ').filter(w => w.length > 0);
            if (words.length >= 2 && words.length <= 4) {
                // Check if words start with capitals and contain only letters
                const isName = words.every(word =>
                    /^[A-Z][a-z]*$/.test(word) || /^[A-Z][a-z]*\.$/.test(word)
                );
                if (isName) {
                    fullName = line;
                    break;
                }
            }
        }

        // Enhanced address extraction
        const addressPatterns = [
            /\d+\s+[A-Za-z\s,]+(?:Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Drive|Dr|Lane|Ln|Court|Ct|Circle|Cir|Way)[A-Za-z\s,]*,?\s*[A-Za-z\s]+,?\s*[A-Z]{2}\s*\d{5}/gi,
            /[A-Za-z\s,]+,\s*[A-Z]{2}\s*\d{5}/gi,
            /[A-Za-z\s]+,\s*[A-Z]{2}/gi
        ];

        let address = '';
        for (const pattern of addressPatterns) {
            const addressMatch = textContent.match(pattern);
            if (addressMatch) {
                address = addressMatch[0].trim();
                break;
            }
        }

        // Enhanced skills extraction
        const skillSectionKeywords = [
            'SKILLS', 'TECHNICAL SKILLS', 'CORE COMPETENCIES', 'TECHNOLOGIES',
            'PROGRAMMING LANGUAGES', 'TOOLS', 'SOFTWARE', 'EXPERTISE', 'PROFICIENCIES'
        ];

        let skills: any[] = [];
        const upperContent = textContent.toUpperCase();

        for (const keyword of skillSectionKeywords) {
            const skillIndex = upperContent.indexOf(keyword);
            if (skillIndex !== -1) {
                // Find content after the keyword
                const afterKeyword = textContent.substring(skillIndex + keyword.length);

                // Find the end of skills section
                const nextSectionPattern = /(EXPERIENCE|EDUCATION|WORK|EMPLOYMENT|PROJECTS|CERTIFICATIONS|SUMMARY|OBJECTIVE)/i;
                const skillEndIndex = afterKeyword.search(nextSectionPattern);

                const skillEndPos = skillEndIndex !== -1 ? skillEndIndex : Math.min(500, afterKeyword.length);
                const skillSection = afterKeyword.substring(0, skillEndPos);

                // Parse skills from the section
                const skillText = skillSection
                    .replace(/\n/g, ' ')
                    .replace(/[•\-\*]/g, ',') // Replace bullets with commas
                    .replace(/\s+/g, ' ')
                    .trim();

                const skillItems = skillText
                    .split(/[,;|\/]/)
                    .map(skill => skill.trim())
                    .filter(skill =>
                        skill &&
                        skill.length > 1 &&
                        skill.length < 25 &&
                        !skill.match(/^\d+$/) && // Not just numbers
                        !skill.toLowerCase().includes('year') // Not duration
                    )
                    .slice(0, 10); // Limit to 10 skills

                skills = skillItems.map(skillName => ({
                    id: Math.random().toString(36).substr(2, 9),
                    name: skillName,
                    level: 'Intermediate'
                }));

                if (skills.length > 0) break;
            }
        }

        // Enhanced experience extraction
        const expSectionKeywords = [
            'WORK EXPERIENCE', 'EXPERIENCE', 'PROFESSIONAL EXPERIENCE',
            'EMPLOYMENT HISTORY', 'CAREER HISTORY', 'WORK HISTORY'
        ];

        let experience: any[] = [];

        for (const keyword of expSectionKeywords) {
            const expIndex = upperContent.indexOf(keyword);
            if (expIndex !== -1) {
                const afterKeyword = textContent.substring(expIndex + keyword.length);
                const nextSectionPattern = /(EDUCATION|SKILLS|PROJECTS|CERTIFICATIONS)/i;
                const expEndIndex = afterKeyword.search(nextSectionPattern);

                const expEndPos = expEndIndex !== -1 ? expEndIndex : Math.min(1000, afterKeyword.length);
                const expSection = afterKeyword.substring(0, expEndPos);

                const expLines = expSection.split('\n')
                    .map(line => line.trim())
                    .filter(line => line && line.length > 5);

                let currentJob: any = null;
                let jobCount = 0;

                for (let i = 0; i < expLines.length && jobCount < 3; i++) {
                    const line = expLines[i];

                    // Skip very short lines or section headers
                    if (line.length < 5 || line.match(/^[A-Z\s]+:?$/)) continue;

                    // Look for lines with years (likely job entries)
                    const hasYear = line.match(/\d{4}/);

                    if (hasYear && !currentJob) {
                        // Try to parse job info from the line
                        const parts = line.split(/[-–|•]/);
                        if (parts.length >= 2) {
                            currentJob = {
                                id: Math.random().toString(36).substr(2, 9),
                                title: parts[0].trim() || 'Job Title',
                                company: parts[1].trim() || 'Company Name',
                                duration: hasYear[0] + ' - Present',
                                description: ''
                            };
                        } else {
                            // Single line with year, assume it's a title
                            const nextLine = expLines[i + 1];
                            currentJob = {
                                id: Math.random().toString(36).substr(2, 9),
                                title: line.replace(/\d{4}.*/, '').trim() || 'Job Title',
                                company: nextLine && !nextLine.match(/\d{4}/) ? nextLine : 'Company Name',
                                duration: hasYear[0] + ' - Present',
                                description: ''
                            };
                        }
                    } else if (currentJob && !currentJob.description && line.length > 20) {
                        // Add description to current job
                        currentJob.description = line.substring(0, 200);
                        experience.push(currentJob);
                        currentJob = null;
                        jobCount++;
                    }
                }

                // Add current job even without description
                if (currentJob && jobCount === 0) {
                    currentJob.description = 'Job responsibilities and achievements.';
                    experience.push(currentJob);
                }

                if (experience.length > 0) break;
            }
        }

        // Enhanced education extraction
        const eduSectionKeywords = ['EDUCATION', 'ACADEMIC BACKGROUND', 'QUALIFICATIONS', 'ACADEMIC'];
        let education: any[] = [];

        for (const keyword of eduSectionKeywords) {
            const eduIndex = upperContent.indexOf(keyword);
            if (eduIndex !== -1) {
                const afterKeyword = textContent.substring(eduIndex + keyword.length);
                const eduSection = afterKeyword.substring(0, Math.min(400, afterKeyword.length));
                const eduLines = eduSection.split('\n')
                    .map(line => line.trim())
                    .filter(line => line && line.length > 3);

                if (eduLines.length >= 1) {
                    let degree = '';
                    let institution = '';
                    let year = '';

                    // Look for degree, institution, and year
                    for (const line of eduLines.slice(0, 5)) {
                        if (!degree && (line.match(/bachelor|master|phd|diploma|certificate/i) ||
                            line.match(/b\.|m\.|ph\.d/i))) {
                            degree = line;
                        } else if (!institution && !line.match(/\d{4}/) && line.length > 5 &&
                            !line.match(/bachelor|master|phd|diploma|gpa/i)) {
                            institution = line;
                        }

                        const yearMatch = line.match(/\d{4}/);
                        if (yearMatch && !year) {
                            year = yearMatch[0];
                        }
                    }

                    education = [{
                        id: Math.random().toString(36).substr(2, 9),
                        degree: degree || eduLines[0] || 'Degree',
                        institution: institution || eduLines[1] || 'Institution',
                        year: year || '2020',
                        gpa: ''
                    }];
                    break;
                }
            }
        }

        // Enhanced summary extraction
        let summary = '';
        const summaryKeywords = ['SUMMARY', 'PROFILE', 'OBJECTIVE', 'ABOUT', 'OVERVIEW'];

        for (const keyword of summaryKeywords) {
            const summaryIndex = upperContent.indexOf(keyword);
            if (summaryIndex !== -1) {
                const afterKeyword = textContent.substring(summaryIndex + keyword.length);
                const nextSectionPattern = /(EXPERIENCE|EDUCATION|SKILLS|WORK)/i;
                const summaryEndIndex = afterKeyword.search(nextSectionPattern);

                const summaryEndPos = summaryEndIndex !== -1 ? summaryEndIndex : Math.min(400, afterKeyword.length);
                const summarySection = afterKeyword.substring(0, summaryEndPos);

                const summaryLines = summarySection.split('\n')
                    .map(line => line.trim())
                    .filter(line => line && line.length > 20);

                if (summaryLines.length > 0) {
                    summary = summaryLines.join(' ').substring(0, 300);
                    if (summary.length === 300) summary += '...';
                    break;
                }
            }
        }

        // Fallback for summary
        if (!summary) {
            const paragraphs = textContent.split('\n\n')
                .map(p => p.trim())
                .filter(p => p.length > 50 && p.length < 400 &&
                    !p.includes('@') && !p.match(/\d{3}[-.\s]?\d{3}/));
            if (paragraphs.length > 0) {
                summary = paragraphs[0].substring(0, 250);
                if (summary.length === 250) summary += '...';
            }
        }

        return {
            personalInfo: {
                fullName: fullName || 'Name from Resume',
                email: email || '',
                phone: phone || '',
                address: address || '',
                summary: summary || 'Professional summary extracted from your uploaded resume.',
                profilePicture: undefined
            },
            experience: experience.length > 0 ? experience : [{
                id: Math.random().toString(36).substr(2, 9),
                title: 'Position Title',
                company: 'Company Name',
                duration: '2020 - Present',
                description: 'Job responsibilities and achievements extracted from your resume.'
            }],
            education: education.length > 0 ? education : [{
                id: Math.random().toString(36).substr(2, 9),
                degree: 'Degree',
                institution: 'Institution',
                year: '2020',
                gpa: ''
            }],
            skills: skills.length > 0 ? skills : [
                { id: '1', name: 'Skill 1', level: 'Advanced' },
                { id: '2', name: 'Skill 2', level: 'Intermediate' },
                { id: '3', name: 'Skill 3', level: 'Intermediate' }
            ],
            projects: []
        };
    };

    // (Removed duplicate block: skills, experience, education, summary extraction)
    // All resume parsing logic is already handled inside parseResumeContent.

    return (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 mb-6 border-2 border-dashed border-blue-300">
            <div className="text-center">
                <div className="mb-4">
                    <svg className="mx-auto h-12 w-12 text-blue-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Import Existing Resume
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                    Upload your existing resume to automatically extract and populate your information
                </p>

                {isUploading ? (
                    <div className="mb-4">
                        <div className="bg-white rounded-full p-1 shadow-inner">
                            <div
                                className="bg-blue-500 text-xs font-medium text-blue-100 text-center p-0.5 leading-none rounded-full transition-all duration-300"
                                style={{ width: `${uploadProgress}%` }}
                            >
                                {uploadProgress}%
                            </div>
                        </div>
                        <p className="text-sm text-blue-600 mt-2">Processing your resume...</p>
                    </div>
                ) : (
                    <div>
                        <label
                            htmlFor="resume-upload"
                            className="cursor-pointer bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center space-x-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                            </svg>
                            <span>Choose Resume File</span>
                        </label>
                        <input
                            type="file"
                            id="resume-upload"
                            accept=".pdf,.doc,.docx,.txt"
                            onChange={handleFileUpload}
                            className="hidden"
                        />
                    </div>
                )}

                <p className="text-xs text-gray-500 mt-3">
                    Supports PDF, DOC, DOCX, TXT files (max 10MB)
                </p>
            </div>
        </div>
    );
}

export default ResumeUpload;
