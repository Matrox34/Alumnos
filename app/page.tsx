export default function Home() {
  return (
    <div className="card text-center">

      <h1 className="text-3xl font-bold text-blue-900">
        Sistema de Gestión Académica
      </h1>

      <p className="mt-4 text-gray-600">
        Plataforma administrativa para control de alumnos y grupos
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4">

        <div className="p-4 border rounded-xl">
          Registro de Alumnos
        </div>

        <div className="p-4 border rounded-xl">
          Control de Grupos
        </div>

      </div>

    </div>
  )
}
