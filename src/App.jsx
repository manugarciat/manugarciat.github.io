// import { useState } from 'react'

import './App.css'

import {Canvas} from '@react-three/fiber'


function App() {
    const botones =
        [['Home', '/dashboard'],
            ['Equipo', '/team'],
            ['Projects', '/projects'],
            ['Reports', '/reports']]
    return (
        <>
            <nav className="flex sm:justify-center space-x-4">
                {botones.map(([title, url]) =>
                    (<a href={url}
                        className=" px-3 py-2 text-slate-700 font-medium hover:bg-slate-100 hover:text-slate-900 transition ease-out duration-1000">
                            {title}</a>
                    ))}
            </nav>

            <div className="bg-amber-200 justify-center">

                <Canvas>
                    <ambientLight intensity={0.1}/>
                    <directionalLight color="red" position={[0, 0, 5]} intensity={1}/>
                    <mesh position={[0, 0, 0]} rotation={[-0.5, 0.1, 0]}>
                        <boxGeometry args={[2, 2, 2]}/>
                        <meshStandardMaterial/>
                    </mesh>
                </Canvas>
            </div>

            <div className="text-2xl p-8">
                <h2><code>manugarciat.github.io</code></h2>
            </div>
            <h4>work in progress</h4>
            <div className="card">
                <p className="gris">
                    <code> Manuel García Tornadú / Portfolio en construcción.</code>
                </p>
            </div>
        </>
    )
}

export default App
