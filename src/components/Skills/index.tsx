import { useState } from "react";

const Skills = () => {
    const categoriesSkills = [
        {
            category: 'Backend',
            skills: ['Java', 'Php', 'Laravel', 'Spring Boot', 'Mysql', 'Postgres', 'Mongodb', 'SqlServer', 'Redis', 'Maven', 'Composer', 'Gradle', 'Apache Kafka']
        },
        {
            category: 'Devops',
            skills: ['Github Actions', 'Git', 'Docker', 'Jenkins', 'Kubernetes', 'Ansible', 'Terraform', 'Bash Scripting', 'Prometheus', 'Grafana', 'AWS', 'Azure']
        },
        {
            category: 'Aprendiendo',
            skills: ['Python', 'NodeJS', 'React', 'Angular', 'Loki', 'Helm', 'Azure Devops']
        }
    ]
    const [activeCategory, setActiveCategory] = useState(0)
    return (
        <div id="skills" className="flex flex-col justify-center items-center py-10 px-6 md:px-20 gap-10 bg-gradient-to-b from-emerald-50/60 to-white">
            <div className="flex flex-col justify-center gap-6 text-center max-w-4xl">
                <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">Habilidades Técnicas</h2>
                <p className="text-slate-600 mt-2 max-w-2xl">Mi stack tecnológico abarca desde el desarrollo backend hasta la implementación en la nube, con un enfoque en arquitecturas escalables y buenas prácticas.</p>
            </div>

            <div className="flex gap-4 flex-wrap justify-center">
                {categoriesSkills.map((category, index) => (
                    <div key={category.category} className="flex gap-2 items-center">
                        <button
                            aria-pressed={activeCategory === index}
                            onClick={() => setActiveCategory(index)}
                            className={`category-btn px-4 py-2 rounded-full text-xl font-semibold transition-all duration-300 shadow-sm focus:outline-none ${
                                activeCategory === index
                                    ? 'bg-gradient-to-r from-violet-600 to-rose-500 text-white shadow-lg scale-105 ring-4 ring-violet-200'
                                    : 'bg-white text-violet-600 hover:shadow-md'
                            }`}
                        >
                            {category.category}
                        </button>
                    </div>
                ))}
            </div>

            <div className="w-full max-w-4xl">
                {categoriesSkills.map((category, index) => (
                    <div
                        key={category.category}
                        className={`${activeCategory === index ? 'block' : 'hidden'}`}
                    >
                        <div className="skills-grid flex flex-wrap gap-3 mt-6">
                            {category.skills.map((skill: string, i) => (
                                <div
                                    key={skill}
                                    className={`skill-chip px-4 py-2 rounded-full bg-white border border-slate-100 shadow-sm text-lg md:text-xl transform transition hover:-translate-y-1`}
                                    style={{ animationDelay: `${i * 70}ms` }}
                                    role="listitem"
                                >
                                    {skill}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Skills;