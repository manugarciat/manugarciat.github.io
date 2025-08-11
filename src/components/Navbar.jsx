import React from 'react';

export const Navbar = () => {
    // Has mencionado estudios en diseño y datos, usemos eso en la navegación
    const navLinks = [
        { title: 'Inicio', url: '#home' },
        { title: 'Sobre Mí', url: '#about' },
        { title: 'Proyectos', url: '#projects' },
        { title: 'Contacto', url: '#contact' }
    ];

    return (
        // Hacemos la navbar fija en la parte superior y con un fondo semitransparente
        <nav className="fixed top-0 left-0 right-0 z-10 bg-white bg-opacity-80 backdrop-blur-md shadow-md">
            <div className="flex justify-center space-x-4 sm:space-x-6 py-4">
                {navLinks.map(({ title, url }) => (
                    <a
                        key={title}
                        href={url}
                        className="px-3 py-2 text-slate-700 font-medium hover:text-blue-600 transition-colors duration-300"
                    >
                        {title}
                    </a>
                ))}
            </div>
        </nav>
    );
};