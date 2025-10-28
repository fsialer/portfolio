const Footer = () => {
    return (
        <footer className="bg-slate-900 text-white py-8 px-6">
            <div className="max-w-4xl mx-auto text-center">
                <p className="text-slate-300">
                    © {new Date().getFullYear()} - Desarrollado con React + TypeScript
                </p>
            </div>
        </footer>
    )
}

export default Footer;