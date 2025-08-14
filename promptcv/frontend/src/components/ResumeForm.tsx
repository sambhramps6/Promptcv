
interface PersonalInfo {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    summary: string;
    profilePicture?: string;
}

interface Experience {
    id: string;
    title: string;
    company: string;
    duration: string;
    description: string;
}

interface Education {
    id: string;
    degree: string;
    institution: string;
    year: string;
    gpa?: string;
}

interface Skill {
    id: string;
    name: string;
    level: string;
}

interface Project {
    id: string;
    title: string;
    description: string;
    technologies: string;
    link?: string;
}

interface ResumeData {
    personalInfo: PersonalInfo;
    education: Education[];
    experience: Experience[];
    skills: Skill[];
    projects: Project[];
}

interface ResumeFormProps {
    resumeData: ResumeData;
    onDataChange: (section: string, data: any) => void;
}

function ResumeForm({ resumeData, onDataChange }: ResumeFormProps) {
    // Removed unused activeSection state

    const handlePersonalInfoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        onDataChange('personalInfo', {
            ...resumeData.personalInfo,
            [name]: value
        });
    };

    const handleProfilePictureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // Check file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('File size should be less than 5MB');
                return;
            }

            // Check file type
            if (!file.type.startsWith('image/')) {
                alert('Please select a valid image file');
                return;
            }

            const reader = new FileReader();
            reader.onload = (event) => {
                const imageDataUrl = event.target?.result as string;
                onDataChange('personalInfo', {
                    ...resumeData.personalInfo,
                    profilePicture: imageDataUrl
                });
            };
            reader.readAsDataURL(file);
        }
    };

    const removeProfilePicture = () => {
        onDataChange('personalInfo', {
            ...resumeData.personalInfo,
            profilePicture: undefined
        });
    };

    const addExperience = () => {
        const newExperience: Experience = {
            id: Date.now().toString(),
            title: '',
            company: '',
            duration: '',
            description: ''
        };
        onDataChange('experience', [...resumeData.experience, newExperience]);
        // setActiveSection('experience'); // Removed unused setter
    };

    const updateExperience = (id: string, field: string, value: string) => {
        const updatedExperience = resumeData.experience.map(exp =>
            exp.id === id ? { ...exp, [field]: value } : exp
        );
        onDataChange('experience', updatedExperience);
    };

    const removeExperience = (id: string) => {
        const filteredExperience = resumeData.experience.filter(exp => exp.id !== id);
        onDataChange('experience', filteredExperience);
    };

    const addEducation = () => {
        const newEducation: Education = {
            id: Date.now().toString(),
            degree: '',
            institution: '',
            year: '',
            gpa: ''
        };
        onDataChange('education', [...resumeData.education, newEducation]);
        // setActiveSection('education'); // Removed unused setter
    };

    const updateEducation = (id: string, field: string, value: string) => {
        const updatedEducation = resumeData.education.map(edu =>
            edu.id === id ? { ...edu, [field]: value } : edu
        );
        onDataChange('education', updatedEducation);
    };

    const removeEducation = (id: string) => {
        const filteredEducation = resumeData.education.filter(edu => edu.id !== id);
        onDataChange('education', filteredEducation);
    };

    const addSkill = () => {
        const newSkill: Skill = {
            id: Date.now().toString(),
            name: '',
            level: 'Intermediate'
        };
        onDataChange('skills', [...resumeData.skills, newSkill]);
        // setActiveSection('skills'); // Removed unused setter
    };

    const updateSkill = (id: string, field: string, value: string) => {
        const updatedSkills = resumeData.skills.map(skill =>
            skill.id === id ? { ...skill, [field]: value } : skill
        );
        onDataChange('skills', updatedSkills);
    };

    const removeSkill = (id: string) => {
        const filteredSkills = resumeData.skills.filter(skill => skill.id !== id);
        onDataChange('skills', filteredSkills);
    };

    const addProject = () => {
        const newProject: Project = {
            id: Date.now().toString(),
            title: '',
            description: '',
            technologies: '',
            link: ''
        };
        onDataChange('projects', [...(resumeData.projects || []), newProject]);
        // setActiveSection('projects'); // Removed unused setter
    };

    const updateProject = (id: string, field: string, value: string) => {
        const updatedProjects = (resumeData.projects || []).map(project =>
            project.id === id ? { ...project, [field]: value } : project
        );
        onDataChange('projects', updatedProjects);
    };

    const removeProject = (id: string) => {
        const filteredProjects = (resumeData.projects || []).filter(project => project.id !== id);
        onDataChange('projects', filteredProjects);
    };

    return (
        <div className="space-y-6">
            {/* Personal Information */}
            <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900">Personal Information</h3>

                {/* Profile Picture Upload */}
                <div className="flex flex-col items-center space-y-4 p-4 border-2 border-dashed border-gray-300 rounded-lg">
                    <div className="text-center">
                        <h4 className="text-sm font-medium text-gray-700 mb-2">Profile Picture</h4>
                        {resumeData.personalInfo.profilePicture ? (
                            <div className="relative">
                                <img
                                    src={resumeData.personalInfo.profilePicture}
                                    alt="Profile"
                                    className="w-32 h-32 rounded-full object-cover border-4 border-gray-200 mx-auto"
                                />
                                <button
                                    onClick={removeProfilePicture}
                                    className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 transition-colors"
                                    title="Remove photo"
                                >
                                    ×
                                </button>
                            </div>
                        ) : (
                            <div className="w-32 h-32 rounded-full bg-gray-100 border-4 border-gray-200 mx-auto flex items-center justify-center">
                                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </div>
                        )}
                    </div>
                    <div className="flex flex-col items-center space-y-2">
                        <label
                            htmlFor="profilePicture"
                            className="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm"
                        >
                            {resumeData.personalInfo.profilePicture ? 'Change Photo' : 'Upload Photo'}
                        </label>
                        <input
                            type="file"
                            id="profilePicture"
                            accept="image/*"
                            onChange={handleProfilePictureUpload}
                            className="hidden"
                        />
                        <p className="text-xs text-gray-500">PNG, JPG up to 5MB</p>
                    </div>
                </div>

                <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name
                    </label>
                    <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={resumeData.personalInfo.fullName}
                        onChange={handlePersonalInfoChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your full name"
                    />
                </div>

                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={resumeData.personalInfo.email}
                        onChange={handlePersonalInfoChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your email"
                    />
                </div>

                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                        Phone
                    </label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={resumeData.personalInfo.phone}
                        onChange={handlePersonalInfoChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your phone number"
                    />
                </div>

                <div>
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                        Address
                    </label>
                    <input
                        type="text"
                        id="address"
                        name="address"
                        value={resumeData.personalInfo.address}
                        onChange={handlePersonalInfoChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your address"
                    />
                </div>

                <div>
                    <label htmlFor="summary" className="block text-sm font-medium text-gray-700 mb-1">
                        Professional Summary
                    </label>
                    <textarea
                        id="summary"
                        name="summary"
                        value={resumeData.personalInfo.summary}
                        onChange={handlePersonalInfoChange}
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Write a brief summary of your professional background..."
                    />
                </div>
            </div>

            {/* Experience Section */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-gray-900">Experience</h3>
                    <button
                        onClick={addExperience}
                        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-200"
                    >
                        + Add Experience
                    </button>
                </div>

                {resumeData.experience.map((exp) => (
                    <div key={exp.id} className="border border-gray-300 rounded-lg p-4 space-y-3">
                        <div className="flex justify-between items-start">
                            <h4 className="font-medium text-gray-900">Experience Entry</h4>
                            <button
                                onClick={() => removeExperience(exp.id)}
                                className="text-red-600 hover:text-red-800"
                            >
                                Remove
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <input
                                type="text"
                                placeholder="Job Title"
                                value={exp.title}
                                onChange={(e) => updateExperience(exp.id, 'title', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <input
                                type="text"
                                placeholder="Company Name"
                                value={exp.company}
                                onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <input
                            type="text"
                            placeholder="Duration (e.g., Jan 2020 - Dec 2022)"
                            value={exp.duration}
                            onChange={(e) => updateExperience(exp.id, 'duration', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        <textarea
                            placeholder="Description of your role and achievements..."
                            value={exp.description}
                            onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                ))}
            </div>

            {/* Education Section */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-gray-900">Education</h3>
                    <button
                        onClick={addEducation}
                        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-200"
                    >
                        + Add Education
                    </button>
                </div>

                {resumeData.education.map((edu) => (
                    <div key={edu.id} className="border border-gray-300 rounded-lg p-4 space-y-3">
                        <div className="flex justify-between items-start">
                            <h4 className="font-medium text-gray-900">Education Entry</h4>
                            <button
                                onClick={() => removeEducation(edu.id)}
                                className="text-red-600 hover:text-red-800"
                            >
                                Remove
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <input
                                type="text"
                                placeholder="Degree"
                                value={edu.degree}
                                onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <input
                                type="text"
                                placeholder="Institution"
                                value={edu.institution}
                                onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <input
                                type="text"
                                placeholder="Year (e.g., 2020)"
                                value={edu.year}
                                onChange={(e) => updateEducation(edu.id, 'year', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <input
                                type="text"
                                placeholder="GPA (optional)"
                                value={edu.gpa || ''}
                                onChange={(e) => updateEducation(edu.id, 'gpa', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>
                ))}
            </div>

            {/* Skills Section */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-gray-900">Skills</h3>
                    <button
                        onClick={addSkill}
                        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-200"
                    >
                        + Add Skill
                    </button>
                </div>

                {resumeData.skills.map((skill) => (
                    <div key={skill.id} className="border border-gray-300 rounded-lg p-4 space-y-3">
                        <div className="flex justify-between items-start">
                            <h4 className="font-medium text-gray-900">Skill Entry</h4>
                            <button
                                onClick={() => removeSkill(skill.id)}
                                className="text-red-600 hover:text-red-800"
                            >
                                Remove
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <input
                                type="text"
                                placeholder="Skill Name"
                                value={skill.name}
                                onChange={(e) => updateSkill(skill.id, 'name', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <select
                                value={skill.level}
                                onChange={(e) => updateSkill(skill.id, 'level', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">Intermediate</option>
                                <option value="Advanced">Advanced</option>
                                <option value="Expert">Expert</option>
                            </select>
                        </div>
                    </div>
                ))}
            </div>

            {/* Projects Section */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-gray-900">Projects</h3>
                    <button
                        onClick={addProject}
                        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-200"
                    >
                        + Add Project
                    </button>
                </div>

                {(resumeData.projects || []).map((project) => (
                    <div key={project.id} className="border border-gray-300 rounded-lg p-4 space-y-3">
                        <div className="flex justify-between items-start">
                            <h4 className="font-medium text-gray-900">Project Entry</h4>
                            <button
                                onClick={() => removeProject(project.id)}
                                className="text-red-600 hover:text-red-800"
                            >
                                Remove
                            </button>
                        </div>

                        <input
                            type="text"
                            placeholder="Project Title"
                            value={project.title}
                            onChange={(e) => updateProject(project.id, 'title', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        <textarea
                            placeholder="Project Description"
                            value={project.description}
                            onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        <div className="grid grid-cols-2 gap-3">
                            <input
                                type="text"
                                placeholder="Technologies Used"
                                value={project.technologies}
                                onChange={(e) => updateProject(project.id, 'technologies', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <input
                                type="url"
                                placeholder="Project Link (optional)"
                                value={project.link || ''}
                                onChange={(e) => updateProject(project.id, 'link', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ResumeForm;