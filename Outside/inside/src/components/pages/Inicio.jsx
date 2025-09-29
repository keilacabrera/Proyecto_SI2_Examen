import { useState } from "react";
import { Link } from "react-router-dom";
// import { tarjetas } from "../data";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";



export default function Inicio() {


    const tarjetas = [
        { id: 1, titulo: "Tarjeta 1", descripcion: "Descripción de la tarjeta 1" },
        { id: 2, titulo: "Tarjeta 2", descripcion: "Descripción de la tarjeta 2" },
        { id: 3, titulo: "Tarjeta 3", descripcion: "Descripción de la tarjeta 3" },
        { id: 4, titulo: "Tarjeta 4", descripcion: "Descripción de la tarjeta 4" },
        { id: 5, titulo: "Tarjeta 5", descripcion: "Descripción de la tarjeta 5" },
        { id: 6, titulo: "Tarjeta 6", descripcion: "Descripción de la tarjeta 6" },
        { id: 7, titulo: "Tarjeta 7", descripcion: "Descripción de la tarjeta 7" },
        { id: 8, titulo: "Tarjeta 8", descripcion: "Descripción de la tarjeta 8" },
        { id: 9, titulo: "Tarjeta 9", descripcion: "Descripción de la tarjeta 9" },
    ];
    const [busqueda, setBusqueda] = useState("");
    const [pagina, setPagina] = useState(1);
    const porPagina = 4; // tarjetas por página

    // 🔍 Filtrar tarjetas
    const filtradas = tarjetas.filter((t) =>
        t.titulo.toLowerCase().includes(busqueda.toLowerCase())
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
        <div className="max-w-6xl mx-auto p-6 flex flex-col gap-8">
            {/* 🔍 Buscador */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
                <input
                    type="text"
                    placeholder="Buscar tarjeta..."
                    value={busqueda}
                    onChange={(e) => {
                        setBusqueda(e.target.value);
                        setPagina(1); // reset al cambiar búsqueda
                    }}
                    className="flex-1 border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
                />
            </div>

            {/* 📇 Tarjetas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {visibles.map((t) => (
                    <Link
                        key={t.id}
                        to={`/detalle/${t.id}`}
                        className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition cursor-pointer block"
                    >
                        <h3 className="text-lg font-bold mb-2">{t.titulo}</h3>
                        <p className="text-gray-600">{t.descripcion}</p>
                    </Link>
                ))}
            </div>

            {/* 📌 Paginación */}
            {totalPaginas > 1 && (
                <div className="flex justify-center items-center gap-2">
                    <button
                        onClick={() => cambiarPagina(pagina - 1)}
                        disabled={pagina === 1}
                        className="flex items-center gap-1 px-3 py-1 border rounded-lg hover:bg-gray-100 disabled:opacity-50"
                    >
                        <LuChevronLeft size={18} /> Anterior
                    </button>

                    {[...Array(totalPaginas)].map((_, i) => (
                        <button
                            key={i}
                            onClick={() => cambiarPagina(i + 1)}
                            className={`px-3 py-1 border rounded-lg ${pagina === i + 1
                                    ? "bg-blue-600 text-white"
                                    : "hover:bg-gray-100"
                                }`}
                        >
                            {i + 1}
                        </button>
                    ))}

                    <button
                        onClick={() => cambiarPagina(pagina + 1)}
                        disabled={pagina === totalPaginas}
                        className="flex items-center gap-1 px-3 py-1 border rounded-lg hover:bg-gray-100 disabled:opacity-50"
                    >
                        Siguiente <LuChevronRight size={18} />
                    </button>
                </div>
            )}
        </div>
    );
}
