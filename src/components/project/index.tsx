const Project = () => {
    const projects = [
         {
            name: "SGCEasy - (Sistema de gestión de clientes)",
            description: "Registro y gestión de clientes para mejorar control y accesibilidad.",
            tech: ["Spring Boot", "WebFlux", "MongoDB", "EKS", "React", "Apache Kafka", "S3", "Kubernetes", "Docker", "GitHub Actions", "Sonarqube", "Jacoco"],
            repositories: [
                { name: "manantial-ms-customers", url: "https://github.com/fsialer/manantial-ms-customers" },
                { name: "manantial-ms-consumer", url: "https://github.com/fsialer/manantial-ms-consumer" },
                { name: "manantial-gateway", url: "https://github.com/fsialer/manantial-gateway" },
                { name: "pt-customer-app", url: "https://github.com/fsialer/pt-customer-app" },
            ]
        },
        {
            name: "FastTicket",
            description: "Gestión automática de tickets y asignación en helpdesk para atención eficiente.",
            tech: ["Spring Boot", "WebFlux", "PostgreSQL", "Redis", "AKS", "Angular", "Apache Kafka", "Kubernetes", "Docker", "GitHub Actions", "Sonarqube", "Jacoco"],
            repositories: [
                { name: "fastticket-user-service", url: "https://github.com/fsialer/fastticket-user-service" }
            ]
        }
    ]
    return (
       <div id="projects" className="bg-white flex flex-col justify-center items-center py-12 px-6 md:px-20 gap-10">
            <div className="flex flex-col justify-center text-center">
                <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">Proyectos Destacados</h2>
                <p className="text-slate-600 mt-2 max-w-2xl">Proyectos reales aplicando microservicios, CI/CD y despliegue en Kubernetes.</p>
            </div>

            <div className="project-list grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl">
                {projects.map((project, index) => (
                    <article
                        key={index}
                        className="project-card relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-emerald-50 p-4 shadow-md border border-transparent transform transition-all duration-400 hover:scale-[1.02] hover:shadow-2xl"
                        aria-labelledby={`project-title-${index}`}
                    >
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-violet-600 to-rose-500" />
                        <div className="flex flex-col gap-3">
                            <div className="flex items-start justify-between gap-2">
                                <h3 id={`project-title-${index}`} className="text-lg md:text-xl font-semibold text-slate-800">{project.name}</h3>
                            </div>

                            <p className="text-slate-700 text-sm md:text-base">{project.description}</p>

                            <div className="pt-1">
                                <p className="text-xs text-slate-500 mb-1 font-medium">Repositorios</p>
                                <ul className="list-inside list-none space-y-1">
                                    {project.repositories.map((r, i) => (
                                        <li key={i} className="text-sm">
                                            <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-violet-600 hover:underline">
                                                {r.name}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex flex-wrap gap-2 pt-3">
                                {project.tech.map((techItem) => (
                                    <span
                                        key={techItem}
                                        className="px-3 py-1 rounded-full bg-white/70 border border-slate-100 text-xs md:text-sm text-slate-700 shadow-sm"
                                    >
                                        {techItem}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    )
}

export default Project;