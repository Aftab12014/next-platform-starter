import Image from 'next/image';

export default function Portfolio() {
    return (
        <div className="flex flex-col gap-16 py-8">
            {/* Hero Section */}
            <section className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-primary shadow-xl flex-shrink-0">
                    <Image
                        src="/images/profile.jpeg"
                        alt="Aftab Ahmed"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
                <div className="text-center md:text-left">
                    <h1 className="mb-2 text-primary">Vairagkar Aftab Ahmed</h1>
                    <p className="text-xl md:text-2xl mb-4 text-gray-300">Software Engineer</p>
                    <p className="text-gray-400 mb-6 max-w-xl">
                        Aspiring engineer with a passion for programming and creative problem-solving.
                        Currently pursuing Bachelor of Engineering at Brahmdevdada Mane Institute of Technology.
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                        <a href="mailto:vairagkaraftab@gmail.com" className="btn">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            Contact Me
                        </a>
                        <a href="tel:+917745075728" className="btn bg-secondary hover:bg-secondary/85">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            Call Me
                        </a>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="bg-neutral-900/50 rounded-xl p-8 scroll-mt-20">
                <h2 className="mb-6 text-primary border-b border-primary/30 pb-3">About Me</h2>
                <p className="text-gray-300 text-lg leading-relaxed">
                    I am dedicated to contributing my positive attitude, adaptability, and strong communication
                    skills to support team goals and deliver quality work. With a background in engineering and
                    a keen interest in artificial intelligence and computer vision, I strive to create innovative
                    solutions that make a difference.
                </p>
            </section>

            {/* Education Section */}
            <section id="education" className="scroll-mt-20">
                <h2 className="mb-8 text-primary border-b border-primary/30 pb-3">Education</h2>
                <div className="space-y-6">
                    <EducationCard
                        year="2025"
                        degree="Bachelor of Engineering"
                        institution="Brahmdevdada Mane Institute of Technology"
                        current={true}
                    />
                    <EducationCard
                        year="2021"
                        degree="Higher Secondary Certificate"
                        institution="M.A. Pangal Anglo Urdu High School & Jr. College of Arts & Science Solapur"
                    />
                    <EducationCard
                        year="2019"
                        degree="Secondary School Certificate"
                        institution="Twinkle English Medium School"
                    />
                </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className="scroll-mt-20">
                <h2 className="mb-8 text-primary border-b border-primary/30 pb-3">Skills</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <SkillCategory title="Programming Languages" skills={['Python', 'Java']} />
                    <SkillCategory title="Core Competencies" skills={['Programming', 'Creative Thinking', 'Problem Solving', 'Team Collaboration']} />
                </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="scroll-mt-20">
                <h2 className="mb-8 text-primary border-b border-primary/30 pb-3">Projects</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <ProjectCard
                        title="AI Desktop Assistant"
                        description="A comprehensive desktop assistant designed to improve user productivity and efficiency. Utilizes sophisticated voice input features to process both text and speech commands, providing recommendations and insightful answers based on user inquiries."
                        tags={['Python', 'AI', 'Voice Recognition', 'NLP']}
                    />
                    <ProjectCard
                        title="Air Drawing by Hand Detection"
                        description="An innovative technology that allows users to create digital drawings using hand movements without physical contact with a device. Leverages computer vision and hand tracking to translate gestures into digital art."
                        tags={['Python', 'Computer Vision', 'OpenCV', 'Hand Tracking']}
                    />
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="bg-neutral-900/50 rounded-xl p-8 text-center scroll-mt-20">
                <h2 className="mb-6 text-primary">Get In Touch</h2>
                <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                    I'm always open to discussing new opportunities, projects, or collaborations.
                    Feel free to reach out!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <div className="flex items-center gap-2 text-gray-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <a href="mailto:vairagkaraftab@gmail.com">vairagkaraftab@gmail.com</a>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <a href="tel:+917745075728">+91 7745075728</a>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>Solapur, Maharashtra, India</span>
                    </div>
                </div>
            </section>
        </div>
    );
}

function EducationCard({ year, degree, institution, current = false }) {
    return (
        <div className="flex gap-6 items-start">
            <div className="flex flex-col items-center">
                <div className={`w-4 h-4 rounded-full ${current ? 'bg-primary animate-pulse' : 'bg-secondary'}`}></div>
                <div className="w-0.5 h-full bg-secondary/50 mt-2"></div>
            </div>
            <div className="flex-1 bg-neutral-900/30 rounded-lg p-5 border border-neutral-800 hover:border-primary/50 transition-colors">
                <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                    <h3 className="text-white">{degree}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${current ? 'bg-primary text-primary-content' : 'bg-secondary/30 text-secondary'}`}>
                        {year}
                    </span>
                </div>
                <p className="text-gray-400">{institution}</p>
            </div>
        </div>
    );
}

function SkillCategory({ title, skills }) {
    return (
        <div className="bg-neutral-900/30 rounded-lg p-6 border border-neutral-800">
            <h3 className="text-white mb-4">{title}</h3>
            <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                    <span
                        key={index}
                        className="px-4 py-2 bg-secondary/20 text-primary rounded-full text-sm font-medium border border-secondary/30 hover:border-primary transition-colors"
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </div>
    );
}

function ProjectCard({ title, description, tags }) {
    return (
        <div className="bg-neutral-900/30 rounded-xl p-6 border border-neutral-800 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5">
            <h3 className="text-white mb-3">{title}</h3>
            <p className="text-gray-400 mb-4 text-sm leading-relaxed">{description}</p>
            <div className="flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                    <span
                        key={index}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium"
                    >
                        {tag}
                    </span>
                ))}
            </div>
        </div>
    );
}
