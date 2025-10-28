import { useState } from "react";
import linkedin from '../../assets/img/LinkedIn.svg';
import github from '../../assets/img/GitHub.svg';

const Contact = () => {
    const [copied, setCopied] = useState<{ [k: string]: boolean }>({});

    const copyToClipboard = async (key: string, text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(prev => ({ ...prev, [key]: true }));
            setTimeout(() => setCopied(prev => ({ ...prev, [key]: false })), 1800);
        } catch {
            // fallback silencioso
        }
    };
    const contacts = [
        {
            key: 'linkedin',
            title: 'LinkedIn',
            subtitle: 'Red profesional',
            url: 'https://www.linkedin.com/in/fernando-alexis-sialer-ayala-39084667',
            img: linkedin,
            text: 'linkedin.com/in/fernando-alexis-sialer-ayala-39084667'
        },
        {
            key: 'github',
            title: 'GitHub',
            subtitle: 'Código y proyectos',
            url: 'https://github.com/fsialer',
            img: github,
            text: 'github.com/fsialer'
        }
    ];
    return (
        <section id="contactme" className="bg-gradient-to-r from-emerald-50 via-white to-emerald-100/40 flex flex-col items-center py-12 px-6 md:px-20 gap-8">
            <header className="text-center max-w-3xl">
                <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Contáctame</h2>
                <p className="text-slate-600 mt-2">Conecta para colaborar en proyectos backend, cloud o DevOps.</p>
            </header>

            <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6">
                {contacts.map((it) => (
                    <article
                        key={it.key}
                        className="group relative flex items-center gap-4 p-4 rounded-2xl bg-white/80 border border-white/40 shadow-md transform transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl"
                        aria-labelledby={`contact-${it.key}`}
                    >
                        <div className="flex-shrink-0">
                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-violet-600 to-rose-500 p-3 flex items-center justify-center shadow-sm transform transition-all duration-300 group-hover:scale-105">
                                <img src={it.img} alt={`${it.title} icon`} className="w-full h-full object-contain" />
                            </div>
                        </div>

                        <div className="flex-1 min-w-0">
                            <h3 id={`contact-${it.key}`} className="text-lg md:text-xl font-semibold text-slate-800">{it.title}</h3>
                            <p className="text-sm text-slate-600">{it.subtitle}</p>
                            <a
                                href={it.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-violet-600 hover:underline text-sm mt-1 inline-block"
                            >
                                {it.text}
                            </a>
                        </div>

                        <div className="flex flex-col items-end gap-2">
                            <a
                                href={it.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-1 rounded-full bg-gradient-to-r from-violet-600 to-rose-500 text-white text-sm font-semibold shadow-sm hover:opacity-95 transition"
                                aria-label={`Abrir ${it.title}`}
                            >
                                Abrir
                            </a>

                            <button
                                onClick={() => copyToClipboard(it.key, it.url)}
                                className="px-3 py-1 rounded-full bg-white border border-slate-200 text-sm text-slate-700 shadow-sm hover:bg-slate-50 transition flex items-center gap-2"
                                aria-label={`Copiar enlace de ${it.title}`}
                                title="Copiar enlace"
                            >
                                {copied[it.key] ? 'Copiado ✓' : 'Copiar'}
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default Contact;