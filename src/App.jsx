// eslint-disable-next-line no-unused-vars
import React from 'react';
import './App.css';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
// Importa los otros componentes a medida que los crees
// import { About } from './components/About';
// import { Projects } from './components/Projects';
// import { Contact } from './components/Contact';

function App() {
    return (
        // Usamos un div principal que contendrá toda la página
        <div className="bg-white text-slate-800">
            <Navbar />
            <main>
                <Hero />
                {/* Aquí irás añadiendo las nuevas secciones */}
                {/* <About /> */}
                {/* <Projects /> */}
                {/* <Contact /> */}

                {/* Dejamos una sección temporal para el pie de página */}
                <footer className="text-center p-8">
                    <p className="text-slate-500">
                        <code>Manuel García Tornadú / Portafolio en construcción.</code>
                    </p>
                    <h4>work in progress</h4>
                </footer>
            </main>
        </div>
    );
}

export default App;