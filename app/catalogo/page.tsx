export default function Catalogo() {
  return (
    <div className="card">

      <h2 className="text-2xl font-bold text-blue-900 mb-6">
        Configuración de Catálogos
      </h2>

      <div className="grid grid-cols-3 gap-4">

        <div className="p-6 border rounded-xl text-center">
          <h3 className="font-bold mb-2">Carreras</h3>
          <button className="bg-blue-700 text-white p-2 rounded-lg">
            Administrar
          </button>
        </div>

        <div className="p-6 border rounded-xl text-center">
          <h3 className="font-bold mb-2">Turnos</h3>
          <button className="bg-blue-700 text-white p-2 rounded-lg">
            Administrar
          </button>
        </div>

        <div className="p-6 border rounded-xl text-center">
          <h3 className="font-bold mb-2">Grados</h3>
          <button className="bg-blue-700 text-white p-2 rounded-lg">
            Administrar
          </button>
        </div>

      </div>

    </div>
  )
}
