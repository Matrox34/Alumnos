import './globals.css'
import Link from 'next/link'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html>
      <body>

        <div className="min-h-screen">

          <nav className="bg-blue-900 text-white p-5 shadow-lg">
            <div className="max-w-6xl mx-auto flex justify-between items-center">

              <h1 className="text-xl font-bold">
                Universidad Bancaria de México
              </h1>

              <div className="flex gap-6">
                <Link href="/">Inicio</Link>
                <Link href="/alumnos">Registro Alumnos</Link>
                <Link href="/grupos">Registro Grupos</Link>
                <Link href="/mostrar">Mostrar Alumnos</Link>
                <Link href="/catalogo">Config Catálogo</Link>
              </div>

            </div>
          </nav>

          <main className="max-w-6xl mx-auto p-6">
            {children}
          </main>

        </div>

      </body>
    </html>
  )
}
