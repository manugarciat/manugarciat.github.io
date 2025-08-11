import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei'; // OrbitControls es genial para que los usuarios interactúen

export const Hero = () => {
    return (
        <section id="home" className="h-screen w-full bg-slate-100 flex flex-col justify-center items-center">
            <div className="absolute text-center z-0">
                <h1 className="text-4xl md:text-6xl font-bold text-slate-800">manuel garcía tornadú</h1>
                <p className="text-lg md:text-xl text-slate-600 mt-2">Diseño de Imagen y Sonido & Ciencia de Datos</p>
            </div>
            <Canvas>
                {/*  OrbitControls permite al usuario rotar la escena con el mouse */}
                <OrbitControls enableZoom={false} autoRotate={true} />
                <ambientLight intensity={0.5} />
                <directionalLight position={[2, 5, 2]} intensity={1} />
                <mesh>
                    {/*  IcosahedronGeometry es un poco más interesante que un cubo para empezar */}
                    <icosahedronGeometry args={[2, 0]} />
                    <meshStandardMaterial wireframe color="black" />
                </mesh>
            </Canvas>
        </section>
    );
};