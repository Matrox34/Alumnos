export default function MostrarAlumnos() {
  return (
    <div className="card">

      <h2 className="text-2xl font-bold text-blue-900 mb-4">
        Lista de Alumnos
      </h2>

      <table className="w-full border rounded-xl overflow-hidden">

        <thead className="bg-blue-800 text-white">
          <tr>
            <th className="p-3">Nombre</th>
            <th className="p-3">Carrera</th>
            <th className="p-3">Turno</th>
            <th className="p-3">Grado</th>
          </tr>
        </thead>

        <tbody>
          <tr className="text-center">
            <td className="p-3 border">Alumno Ejemplo</td>
            <td className="p-3 border">Administración</td>
            <td className="p-3 border">Matutino</td>
            <td className="p-3 border">1er</td>
          </tr>
        </tbody>

      </table>
    </div>
  )
}
