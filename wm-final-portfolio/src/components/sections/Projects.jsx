import { RevealOnScroll } from "../RevealOnScroll";

export const Projects = () => {
    const projects = [
        {
            title: "Rubber Ducky",
            description: "A little bouncy guy in the corner of your screen.",
            technologies: ["C++", "SFML", "A spritesheet"],
            link: "https://github.com/Nicolas-Okuly/rubber-ducky"
        },
        {
            title: "West-MEC Lost and Found",
            description: "A lost and found as part of the FBLA 2026 Website Coding and Development event.",
            technologies: ["Node.js", "Express", "Prisma", "nodemailer"],
            link: "#"
        },
        {
            title: "console.log",
            description: "A console.log implementation in every language.",
            technologies: ["nodejs", "C++", "Python", "C", "etc..."],
            link: "#"
        },
        {
            title: "SAT Word Game",
            description: "Test your vocabulary using my SAT word game.",
            technologies: ["Vanilla JS", "HTML", "CSS", "Google Sheets"],
            link: "#"
        }
    ];
    return (
        <section
            id="projects"
            className="min-h-screen flex items-center justify-center py-20"
        >
            <RevealOnScroll>
                <div className="max-w-5xl mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-red-500 to-pink-400 bg-clip-text text-transparent text-center">
                        {" "}
                        Featured Projects
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {projects.map((project, index) => (
                            <div
                                key={index}
                                className="glass p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-red-500/30 hover:shadow-[0_4px_20px_rgba(130, 30, 30, 0.2)] transition-all"
                            >
                                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                                <p className="text-gray-400 mb-4">{project.description}</p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.technologies.map((tech, techIndex) => (
                                        <span
                                            key={techIndex}
                                            className="bg-red-500/10 text-red-500 py-1 px-3 rounded-full text-sm transition hover:bg-red-500/20 hover:-translate-y-0.5 hover:shadow-[0_2px_8px_rgba(130, 30, 30, 0.2)]"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex justify-between items-center">
                                    <a
                                        href={project.link}
                                        className="text-red-400 hover:text-red-300 transition-colors my-4">
                                        View Project →
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </RevealOnScroll>
        </section>
    );
};