import { useState, useEffect } from "react";
import { Dialog } from "@headlessui/react";
import AxiosInstance from '../../context/AxiosInstance'

export default function DepartamentoView() {
  const [isOpen, setIsOpen] = useState(false);
  const [residentes, setResidentes] = useState([]);
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [departamentoId] = useState(1); // ejemplo: id del departamento actual

  // Obtener residentes del departamento
  useEffect(() => {
    AxiosInstance.get(`residentes/${departamentoId}/`)
      .then(res => {
        setResidentes(res.data.residentes);
      });
  }, [departamentoId]);

  // Guardar nuevo residente
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await AxiosInstance.post(`residentes/`, {
        nombre,
        edad,
        departamento: departamentoId
      });
      // refrescar lista
      const res = await AxiosInstance.get(`residentes/${departamentoId}/`);
      setResidentes(res.data.residentes);

      // cerrar modal y limpiar
      setIsOpen(false);
      setNombre("");
      setEdad("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Panel de información */}
      <div className="bg-white shadow rounded-2xl p-6 grid md:grid-cols-2 gap-4">
        <div>
          <h2 className="text-xl font-semibold">Departamento A-101</h2>
          <p className="text-gray-600">Ubicación: Torre 1, Piso 3</p>
          <p className="text-gray-600">Metros cuadrados: 120m²</p>
        </div>
        <div>
          <p className="text-gray-600">Propietario: Carlos Sánchez</p>
          <p className="text-gray-600">Estado: Ocupado</p>
        </div>
      </div>

      {/* Tabla de residentes */}
      <div className="bg-white shadow rounded-2xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Residentes</h3>
          <button
            onClick={() => setIsOpen(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
          >
            + Nuevo Residente
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-3">ID</th>
                <th className="p-3">Nombre</th>
                <th className="p-3">Edad</th>
              </tr>
            </thead>
            <tbody>
              {residentes.map((res) => (
                <tr key={res.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{res.id}</td>
                  <td className="p-3">{res.nombre}</td>
                  <td className="p-3">{res.edad}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <Dialog.Overlay className="fixed inset-0 bg-black/50" />
        <div className="relative bg-white rounded-2xl p-6 w-full max-w-md shadow-lg">
          <Dialog.Title className="text-xl font-semibold mb-4">
            Registrar Nuevo Residente
          </Dialog.Title>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium">Nombre</label>
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
                className="mt-1 block w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Edad</label>
              <input
                type="number"
                value={edad}
                onChange={(e) => setEdad(e.target.value)}
                required
                className="mt-1 block w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 border rounded-lg hover:bg-gray-100"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Guardar
              </button>
            </div>
          </form>
        </div>
      </Dialog>
    </div>
  );
}
