import Banner from "./Banner";

const Hero = () => {
    return (
        <div id="aboutme" className="w-full bg-gradient-to-r from-emerald-50 via-white to-emerald-100/40 px-6 md:px-20 py-12 md:py-20">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
                {/* Columna izquierda: texto */}
                <div className="w-full md:w-1/3 flex flex-col gap-5 hero-text">
                    <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">Developer Backend</h2>
                    <p className="text-lg md:text-2xl text-slate-700">
                        Especializado en <span className="text-rose-500 font-semibold">Java</span>, <span className="text-rose-500 font-semibold">Php</span> y <span className="text-rose-500 font-semibold">Python</span>.
                    </p>
                    <p className="text-base md:text-lg text-slate-600">
                       Hola soy Fernando👋, un desarrollador backend con experiencia en el
                    análisis y desarrollo de sofware aplicando buenas prácticas. Y un aventurero del <span className="text-rose-500 font-bold">Cloud</span> con la filosofía <span className="text-rose-500 font-bold">Devops</span>.
                    </p>

                    <div className="flex items-center gap-3 mt-4">
                        <a href="#contactme" className="px-5 py-2 rounded-full bg-gradient-to-r from-violet-600 to-rose-500 text-white font-semibold shadow-lg hover:scale-[1.02] transition-transform">Contactar</a>
                        <a href="#projects" className="px-5 py-2 rounded-full bg-white text-violet-600 font-semibold border border-violet-100 shadow-sm hover:shadow-md transition">Ver proyectos</a>
                    </div>

                    <div className="flex gap-3 mt-6">
                        <div className="px-4 py-2 rounded-xl bg-white/80 backdrop-blur-sm shadow-sm flex items-center gap-3">
                            <span className="text-3xl font-extrabold text-rose-500">5</span>
                            <span className="text-sm text-slate-700">Años</span>
                        </div>
                        <div className="px-4 py-2 rounded-xl bg-white/80 backdrop-blur-sm shadow-sm flex items-center gap-3">
                            <span className="text-3xl font-extrabold text-rose-500">100%</span>
                            <span className="text-sm text-slate-700">Dedicación</span>
                        </div>
                    </div>
                </div>

                {/* Columna derecha: Banner */}
                <div className="basis-2/3 flex justify-center">
                                   <div className="banner-animated w-full flex justify-end">
                                           <Banner></Banner>
                                       </div>
                   
                               </div>
            </div>
        </div>
    )
}

export default Hero;