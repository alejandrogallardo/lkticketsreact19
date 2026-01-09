import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-full bg-gray-100 text-gray-800">
      <div className="text-center p-8 bg-white shadow-lg rounded-xl max-w-md w-full">
        <h1 className="text-8xl font-extrabold text-blue-600 mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-2">Página no encontrada</h2>
        <p className="text-gray-600 mb-6">
          La página que buscas no existe o ha sido movida.
        </p>

        <Link
          to="/"
          className="inline-block px-6 py-2.5 bg-blue-600 text-white font-medium rounded-md shadow hover:bg-blue-700 transition"
        >
          Ir al inicio de sesión
        </Link>
      </div>

      <footer className="mt-6 text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Tu Aplicación
      </footer>
    </div>
  )
}
