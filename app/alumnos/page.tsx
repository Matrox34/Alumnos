export default function RegistroAlumnos() {
  return (
    <div className="card">

      <h2 className="text-2xl font-bold text-blue-900 mb-6">
        Registro de Alumnos
      </h2>

      <form className="grid grid-cols-2 gap-4">

        <input
          className="border p-3 rounded-xl"
          placeholder="Nombres"
        />

        <input
          className="border p-3 rounded-xl"
          placeholder="Apellido Paterno"
        />

        <input
          className="border p-3 rounded-xl"
          placeholder="Apellido Materno"
        />

        <select className="border p-3 rounded-xl">
          <option>Selecciona Carrera</option>
          <option>Administración</option>
          <option>Contaduría</option>
          <option>Derecho</option>
        </select>

        <select className="border p-3 rounded-xl">
          <option>Selecciona Turno</option>
          <option>Matutino</option>
          <option>Vespertino</option>
        </select>

        <select className="border p-3 rounded-xl">
          <option>Selecciona Grado</option>
        </select>

        <div className="col-span-2">
          <button
            type="button"
            className="w-full bg-blue-800 text-white p-3 rounded-xl hover:bg-blue-700"
          >
            Guardar Alumno
          </button>
        </div>

      </form>
    </div>
  )
}
