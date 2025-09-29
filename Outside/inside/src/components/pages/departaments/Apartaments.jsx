import { React, useEffect, useMemo, useState } from 'react'
import AxiosInstance from '../../context/AxiosInstance'
import { Link } from "react-router-dom";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { Box } from '@mui/material'

export default function Apartaments() {

    /////////////////////////////////////////////
    const [myData, setMyData] = useState([])   // arreglo vacío
    const [loading, setLoading] = useState(true)

    const GetData = () => {
        AxiosInstance.get(`users/`)
            .then((res) => {
                setMyData(res.data || [])   // siempre aseguramos un array
                console.log(res.data)
            })
            .catch((err) => {
                console.error("Error al obtener los datos:", err)
            })
            .finally(() => {
                setLoading(false)
            })
    }

    useEffect(() => {
        GetData()
    }, [])

    const [busqueda, setBusqueda] = useState("");
    const [pagina, setPagina] = useState(1);
    const porPagina = 8; // tarjetas por página

    // 🔍 Filtrar tarjetas
    const filtradas = myData.filter((t) =>
        t.first_name.toLowerCase().includes(busqueda.toLowerCase())
    );

    // 📄 Paginación
    const totalPaginas = Math.ceil(filtradas.length / porPagina);
    const inicio = (pagina - 1) * porPagina;
    const visibles = filtradas.slice(inicio, inicio + porPagina);

    const cambiarPagina = (nueva) => {
        if (nueva >= 1 && nueva <= totalPaginas) {
            setPagina(nueva);
        }
    };

    return (
        <div>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
            
                * {
                    font-family: 'Poppins', sans-serif;
                }
            `}</style>
            <h1 className="text-3xl font-semibold text-center mx-auto mb-6">
                Lista de Apartamentos</h1>
            {/* <p className="text-sm text-slate-500 text-center mt-2 max-w-lg mx-auto">
                Stay ahead of the curve with fresh content on code, design, startups, and everything in between.
            </p> */}
            <div className="max-w-6xl mx-auto p-6 flex flex-col gap-8">
                <div className="flex flex-col sm:flex-row gap-4 items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 30 30" fill="#6B7280">
                        <path d="M13 3C7.489 3 3 7.489 3 13s4.489 10 10 10a9.95 9.95 0 0 0 6.322-2.264l5.971 5.971a1 1 0 1 0 1.414-1.414l-5.97-5.97A9.95 9.95 0 0 0 23 13c0-5.511-4.489-10-10-10m0 2c4.43 0 8 3.57 8 8s-3.57 8-8 8-8-3.57-8-8 3.57-8 8-8" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Buscar..."
                        value={busqueda}
                        onChange={(e) => {
                            setBusqueda(e.target.value);
                            setPagina(1); // reset al cambiar búsqueda
                        }}
                        className="max-w-72 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
                    />
                </div>
                {loading ? (
                    <div>Cargando datos...</div>   // mientras llega la info
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {visibles.length === 0 ? (
                            <div>No hay usuarios disponibles.</div>   // mensaje si la API devuelve vacío
                        ) : (
                            visibles.map((item, index) => (
                                <Link key={index} to={`/apartamets/${index}`}
                                    className="max-w-72 w-full hover:-translate-y-0.5 transition duration-300">
                                    <img className="rounded-xl" src="./src/assets/depa1.png" alt="" />
                                    <h3 className="text-base text-slate-900 font-medium mt-3">Apartamento: {item.id}</h3>
                                    <div>Nombre: {item.first_name} {item.last_name}</div>
                                    <div>Teléfono: {item.telefono}</div>
                                    {/* <p className="text-xs text-indigo-600 font-medium mt-1">UI/UX design</p> */}
                                </Link>
                            ))
                        )}
                    </div>
                )}

                {/* 📌 Paginación */}
                {totalPaginas > 1 && (
                    <div className="flex justify-center items-center gap-2 mt-4">
                        <button
                            onClick={() => cambiarPagina(pagina - 1)}
                            disabled={pagina === 1}
                            className="flex items-center gap-1 px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50"
                        >
                            <LuChevronLeft size={18} /> Anterior
                        </button>

                        {[...Array(totalPaginas)].map((_, i) => (
                            <button
                                key={i}
                                onClick={() => cambiarPagina(i + 1)}
                                className={`px-3 py-1 border border-gray-300 rounded-lg ${pagina === i + 1
                                    ? "bg-violet-900 text-white"
                                    : "hover:bg-gray-100"
                                    }`}
                            >
                                {i + 1}
                            </button>
                        ))}

                        <button
                            onClick={() => cambiarPagina(pagina + 1)}
                            disabled={pagina === totalPaginas}
                            className="flex items-center gap-1 px-3 py-1 border border-gray-300 not-only:rounded-lg hover:bg-gray-100 disabled:opacity-50"
                        >
                            Siguiente <LuChevronRight size={18} />
                        </button>
                    </div>
                )}


            </div>




            {/* /////////////////////////////////////////////////////////// */}


        </div>

    );
};
