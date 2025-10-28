const Experience = () => {
    const experiences = [
        {
            title: 'Desarrollador Senior Backend',
            company: 'RETAIL LEONCITO EIRL',
            period: '2022 - 2024',
            responsibilities: [
                'Estuve a cargo del equipo de desarrollo backend, liderando la creación y mantenimiento de servicios utilizando Php con Laravel y Java con Spring Boot.'
            ],
            tech: ['Php', 'Laravel', 'Composer', 'Java', 'Spring boot', 'Mongodb', 'Redis', 'Maven', 'Gradle', 'Docker', 'PostgresSQL', 'PhpUnit', 'JUnit', 'Mockito']
        },
        {
            title: 'Desarrollador Senior Backend',
            company: 'Grupo Leoncito',
            period: '2021 - 2022',
            responsibilities: [
                'Encargado del desarrollo backend y control de calidad del código, utilizando Php con Laravel y Java con Spring Boot.'
            ],
            tech: ['Php', 'Laravel', 'Composer', 'Java', 'Spring boot', 'Mongodb', 'Redis', 'Maven', 'PostgresSQL']
        },
        {
            title: 'Analista Programador',
            company: 'Asesores y Consultores JL Empresariales y Servicios Generales SAC',
            period: '2019 - 2020',
            responsibilities: [
                'Encargado del desarrollo backend utilizando Php con Laravel y encargado de definir estandares de calidad del codigo.'
            ],
            tech: ['Php', 'Laravel', 'Composer', 'Mongodb', 'Redis', 'PostgresSQL']
        },
        {
            title: 'Analista Programador',
            company: 'Siempresoft',
            period: '2017 - 2018',
            responsibilities: [
                'Desarrollo y mantenimiento de aplicaciones empresariales utilizando C# y 4GL con bases de datos Informix y SqlServer; para empresas tercerizadas.'
            ],
            tech: ['C#', '4GL', 'Informix', 'SqlServer']
        },
        {
            title: 'Analista Programador',
            company: 'Life Digital Perú',
            period: '2017 - 2017',
            responsibilities: [
                'Desarrollo de servicios backend utilizando Php y Laravel.'
            ],
            tech: ['Php', 'Larabvel', 'Angular', 'PostgresSql', 'Mysql']
        },
    ]
    return (
        <div id="experiences" className="bg-gradient-to-r from-emerald-50 via-white to-emerald-100/40 flex flex-col justify-center items-center py-10 px-6 md:px-20 gap-10">
            <div className="flex flex-col justify-center text-center">
                <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">Experiencia Profesional</h2>
                <p className="text-slate-600 mt-2">Mi experiencia durante todo estos años. Si desean mas detalles descarguen mi CV</p>
            </div>
            <div className="relative w-full max-w-3xl">
                <div className="hidden md:block absolute left-4 top-6 bottom-6 w-px bg-slate-200"></div>
            </div>
            <div className="experience-list flex flex-col justify-center gap-6 w-full md:w-3/4 lg:w-1/2">
                {experiences.map((exp, index) => (
                    <article
                        key={index}
                        className="experience-card relative md:pl-10 pl-6 py-4 bg-white p-4 rounded-xl shadow-md transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl border-l-4 border-rose-500"
                        aria-labelledby={`exp-title-${index}`}
                    >
                        <div className="hidden md:block absolute -left-3 top-6 w-3 h-3 rounded-full bg-gradient-to-r from-violet-600 to-rose-500 ring-4 ring-white" aria-hidden="true"></div>
                        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2">
                            <h3 id={`exp-title-${index}`} className="text-xl md:text-3xl font-bold">{exp.title}</h3>
                            <span className="px-2 py-1 rounded-xl bg-gradient-to-r from-violet-600 to-rose-500  text-sm text-white font-semibold">{exp.period}</span>
                        </div>

                        <p className="font-semibold text-slate-700">{exp.company}</p>

                        <ul className="list-inside list-disc text-slate-600">
                            {exp.responsibilities.map((r, i) => (
                                <li key={i} className="text-sm md:text-base">{r}</li>
                            ))}
                        </ul>

                        <div className="flex flex-wrap gap-2 pt-1">
                            {exp.tech.map((techItem) => (
                                <span
                                    key={techItem}
                                    className="px-2 py-1 rounded-full border border-slate-200 text-xs md:text-sm bg-slate-50 text-slate-700 shadow-sm"
                                >
                                    {techItem}
                                </span>
                            ))}
                        </div>
                    </article>
                ))}
            </div>

        </div>
    )
}

export default Experience;