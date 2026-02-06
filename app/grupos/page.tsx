export default function RegistroGrupos() {
  return (
    <div className="card">

      <h2 className="text-2xl font-bold text-blue-900 mb-6">
        Registro de Grupos
      </h2>

      <form className="grid grid-cols-2 gap-4">

        <input
          className="border p-3 rounded-xl"
          placeholder="Nombre del Grupo"
        />

        <select className="border p-3 rounded-xl">
          <option>Carrera</option>
        </select>

        <select className="border p-3 rounded-xl">
          <option>Turno</option>
        </select>

        <select className="border p-3 rounded-xl">
          <option>Grado</option>
        </select>

        <div className="col-span-2">
          <button
            className="w-full bg-green-700 text-white p-3 rounded-xl"
          >
            Guardar Grupo
          </button>
        </div>

      </form>
    </div>
  )
}
