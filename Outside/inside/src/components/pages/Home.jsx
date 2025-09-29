import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@mui/material'

export default function Inicio() {

    const [visible, setVisible] = React.useState(false);
    const [position, setPosition] = React.useState({ x: 0, y: 0 });
    const divRef = React.useRef(null);
    const navigate = useNavigate();

    const handleMouseMove = (e) => {
        const bounds = divRef.current.getBoundingClientRect();
        setPosition({ x: e.clientX - bounds.left, y: e.clientY - bounds.top });
    };

    return (
        <>
            <style className='text-align center'>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
            
                * {
                    font-family: 'Poppins', sans-serif;
                }
                    
            `}</style>
            <div className="text-center">

                <h2 className="text-3xl font-bold text-center mx-auto mt-3">Bienvenido a Condominio Smart</h2>
            </div>

            <div className="flex flex-col md:flex-row max-w-6xl mx-auto p-4 gap-6">
                {/* Bloque izquierdo (cards) */}
                <div className="flex-1  p-4 rounded-xl ">
                    {/* <h2 className="text-xl font-bold mb-4">Cards</h2> */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center justify-center">
                        <Button
                            sx={{
                                width: '280px', height: '200px',
                                flexDirection: 'column', alignItems: 'center',
                                justifyContent: 'center', gap: '10px', borderRadius: '16px',
                                border: '1px solid #e0e0e0', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                                backgroundColor: '#fff', transition: 'transform 0.2s, box-shadow 0.2s', '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 8px 12px rgba(0, 0, 0, 0.2)', backgroundColor: '#f9f9f9', },
                            }}
                            variant='contained'
                            color='default'
                            LinkComponent={Link} to="/apartaments">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width='150' height='150'>
                                <path fill="none" stroke="#673ab7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                    d="M2 20h2m0 0h5m-5 0V7.2c0-1.12 0-1.68.218-2.108c.192-.377.497-.682.874-.874C5.52 4 6.08 4 7.2 4h1.6c1.12 0 1.68 0 2.107.218c.377.192.684.497.875.874c.218.427.218.987.218 2.105V10M9 20h11M9 20v-5.632c0-.525 0-.788.063-1.033q.085-.328.272-.61c.14-.21.336-.387.726-.737l2.302-2.068c.755-.678 1.133-1.017 1.56-1.146a2 2 0 0 1 1.154 0c.428.129.806.468 1.562 1.147l2.3 2.067c.39.35.585.527.726.737c.124.187.216.393.271.61c.064.245.064.508.064 1.033V20m0 0h2" />
                            </svg>
                            <h3>Apartamentos</h3>
                        </Button>

                        <Button
                            sx={{
                                width: '280px', height: '200px',
                                flexDirection: 'column', alignItems: 'center',
                                justifyContent: 'center', gap: '10px', borderRadius: '16px',
                                border: '1px solid #e0e0e0', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                                backgroundColor: '#fff', transition: 'transform 0.2s, box-shadow 0.2s', '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 8px 12px rgba(0, 0, 0, 0.2)', backgroundColor: '#f9f9f9', },
                            }}
                            variant='contained'
                            color='default'
                            LinkComponent={Link} to="/apartaments">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width='150' height='150'>
                                <path fill="none" stroke="#673ab7" strokeWidth="2" strokeLinecap="round"
                                    d="M4 13c1.1 0 2-.9 2-2s-.9-2-2-2s-2 .9-2 2s.9 2 2 2m1.13 1.1c-.37-.06-.74-.1-1.13-.1c-.99 0-1.93.21-2.78.58A2.01 2.01 0 0 0 0 16.43V18h4.5v-1.61c0-.83.23-1.61.63-2.29M20 13c1.1 0 2-.9 2-2s-.9-2-2-2s-2 .9-2 2s.9 2 2 2m4 3.43c0-.81-.48-1.53-1.22-1.85A6.95 6.95 0 0 0 20 14c-.39 0-.76.04-1.13.1c.4.68.63 1.46.63 2.29V18H24zm-7.76-2.78c-1.17-.52-2.61-.9-4.24-.9s-3.07.39-4.24.9A2.99 2.99 0 0 0 6 16.39V18h12v-1.61c0-1.18-.68-2.26-1.76-2.74M8.07 16c.09-.23.13-.39.91-.69c.97-.38 1.99-.56 3.02-.56s2.05.18 3.02.56c.77.3.81.46.91.69zM12 8c.55 0 1 .45 1 1s-.45 1-1 1s-1-.45-1-1s.45-1 1-1m0-2c-1.66 0-3 1.34-3 3s1.34 3 3 3s3-1.34 3-3s-1.34-3-3-3" />
                            </svg>
                            <h3>Residentes</h3>
                        </Button>

                        <Button
                            sx={{
                                width: '280px', height: '200px',
                                flexDirection: 'column', alignItems: 'center',
                                justifyContent: 'center', gap: '10px', borderRadius: '16px',
                                border: '1px solid #e0e0e0', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                                backgroundColor: '#fff', transition: 'transform 0.2s, box-shadow 0.2s', '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 8px 12px rgba(0, 0, 0, 0.2)', backgroundColor: '#f9f9f9', },
                            }}
                            variant='contained'
                            color='default'
                            LinkComponent={Link} to="/apartaments">
                            <svg width="150" height="150" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M14 18.667V24.5m4.668-8.167V24.5m4.664-12.833V24.5m2.333-21L15.578 13.587a.584.584 0 0 1-.826 0l-3.84-3.84a.583.583 0 0 0-.825 0L2.332 17.5M4.668 21v3.5m4.664-8.167V24.5"
                                    stroke="#673ab7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <h3>Reportes</h3>
                        </Button>
                        <Button
                            sx={{
                                width: '280px', height: '200px',
                                flexDirection: 'column', alignItems: 'center',
                                justifyContent: 'center', gap: '10px', borderRadius: '16px',
                                border: '1px solid #e0e0e0', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                                backgroundColor: '#fff', transition: 'transform 0.2s, box-shadow 0.2s', '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 8px 12px rgba(0, 0, 0, 0.2)', backgroundColor: '#f9f9f9', },
                            }}
                            variant='contained'
                            color='default'
                            LinkComponent={Link} to="/apartaments">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14" width='150' height='150'>
                                <g fill="none" stroke="#673ab7" strokeLinecap="round" strokeLinejoin="round">
                                    <ellipse cx="9" cy="5.5" rx="4.5" ry="2" />
                                    <path d="M4.5 5.5v6c0 1.1 2 2 4.5 2s4.5-.9 4.5-2v-6" />
                                    <path d="M13.5 8.5c0 1.1-2 2-4.5 2s-4.5-.9-4.5-2m4.4-7A6.77 6.77 0 0 0 5 .5C2.51.5.5 1.4.5 2.5c0 .59.58 1.12 1.5 1.5" />
                                    <path d="M2 10C1.08 9.62.5 9.09.5 8.5v-6" />
                                    <path d="M2 7C1.08 6.62.5 6.09.5 5.5" /></g>
                            </svg>
                            <h3>Finanzas</h3>
                        </Button>
                    </div>
                </div>

                {/* Bloque derecho (panel de información) */}
                <div className="w-full md:w-1/3 p-4 rounded-xl">
                    <div ref={divRef} onMouseMove={handleMouseMove} onMouseEnter={() => setVisible(true)} onMouseLeave={() => setVisible(false)}
                        onClick={() => navigate(`/condominio`)}
                        className="relative w-80 h-96 rounded-xl p-0.5 bg-white backdrop-blur-md text-gray-800 overflow-hidden shadow-lg cursor-pointer border"
                    >
                        {visible && (
                            <div className="pointer-events-none blur-xl bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 size-60 absolute z-0 transition-opacity duration-300"
                                style={{ top: position.y - 120, left: position.x - 120, }}
                            />
                        )}

                        <div className="relative z-10 bg-white p-2 h-full w-full rounded-[10px] flex flex-col items-center">
                            <img src="./src/assets/depa2.jpg" className="w-50 h-30  shadow-md my-4" />
                            <h2 className="text-2xl font-bold text-gray-800 mb-1">SGC. Condominium</h2>
                            <p className="text-sm text-gray-500 font-medium">
                                Dirección: Av. Bolívar</p>
                            <p className="text-sm text-gray-500 font-medium">
                                Telefono: 66723412</p>    
                            <p className="text-sm text-gray-500 font-medium mb-3">
                                Unidades: 40 </p>   
                            
                            <div className="flex space-x-4 mb-4 text-xl text-indigo-600">
                                <a href="#" target="_blank" className='hover:-translate-y-0.5 transition'>
                                    <svg className="size-7" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                        <path fillRule="evenodd" d="M12.006 2a9.847 9.847 0 0 0-6.484 2.44 10.32 10.32 0 0 0-3.393 6.17 10.48 10.48 0 0 0 1.317 6.955 10.045 10.045 0 0 0 5.4 4.418c.504.095.683-.223.683-.494 0-.245-.01-1.052-.014-1.908-2.78.62-3.366-1.21-3.366-1.21a2.711 2.711 0 0 0-1.11-1.5c-.907-.637.07-.621.07-.621.317.044.62.163.885.346.266.183.487.426.647.71.135.253.318.476.538.655a2.079 2.079 0 0 0 2.37.196c.045-.52.27-1.006.635-1.37-2.219-.259-4.554-1.138-4.554-5.07a4.022 4.022 0 0 1 1.031-2.75 3.77 3.77 0 0 1 .096-2.713s.839-.275 2.749 1.05a9.26 9.26 0 0 1 5.004 0c1.906-1.325 2.74-1.05 2.74-1.05.37.858.406 1.828.101 2.713a4.017 4.017 0 0 1 1.029 2.75c0 3.939-2.339 4.805-4.564 5.058a2.471 2.471 0 0 1 .679 1.897c0 1.372-.012 2.477-.012 2.814 0 .272.18.592.687.492a10.05 10.05 0 0 0 5.388-4.421 10.473 10.473 0 0 0 1.313-6.948 10.32 10.32 0 0 0-3.39-6.165A9.847 9.847 0 0 0 12.007 2Z" clipRule="evenodd" />
                                    </svg>
                                </a>
                                <a href="#" target="_blank" className='hover:-translate-y-0.5 transition'>
                                    <svg className="size-7" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                        <path fillRule="evenodd" d="M12.51 8.796v1.697a3.738 3.738 0 0 1 3.288-1.684c3.455 0 4.202 2.16 4.202 4.97V19.5h-3.2v-5.072c0-1.21-.244-2.766-2.128-2.766-1.827 0-2.139 1.317-2.139 2.676V19.5h-3.19V8.796h3.168ZM7.2 6.106a1.61 1.61 0 0 1-.988 1.483 1.595 1.595 0 0 1-1.743-.348A1.607 1.607 0 0 1 5.6 4.5a1.601 1.601 0 0 1 1.6 1.606Z" clipRule="evenodd" />
                                        <path d="M7.2 8.809H4V19.5h3.2V8.809Z" />
                                    </svg>
                                </a>
                                <a href="#" target="_blank" className='hover:-translate-y-0.5 transition'>
                                    <svg className="size-7" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                        <path fillRule="evenodd" d="M22 5.892a8.178 8.178 0 0 1-2.355.635 4.074 4.074 0 0 0 1.8-2.235 8.343 8.343 0 0 1-2.605.981A4.13 4.13 0 0 0 15.85 4a4.068 4.068 0 0 0-4.1 4.038c0 .31.035.618.105.919A11.705 11.705 0 0 1 3.4 4.734a4.006 4.006 0 0 0 1.268 5.392 4.165 4.165 0 0 1-1.859-.5v.05A4.057 4.057 0 0 0 6.1 13.635a4.192 4.192 0 0 1-1.856.07 4.108 4.108 0 0 0 3.831 2.807A8.36 8.36 0 0 1 2 18.184 11.732 11.732 0 0 0 8.291 20 11.502 11.502 0 0 0 19.964 8.5c0-.177 0-.349-.012-.523A8.143 8.143 0 0 0 22 5.892Z" clipRule="evenodd" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}
