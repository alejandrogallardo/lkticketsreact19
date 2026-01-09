import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div className="flex flex-col items-center justify-center h-full bg-gray-100 text-gray-800">
      <div className="text-center p-6 bg-white shadow-md rounded-lg max-w-sm w-full">
        <h1 className="text-6xl font-bold text-red-500 mb-4">403</h1>
        <h2 className="text-2xl font-semibold mb-2">Acceso no autorizado</h2>
        <p className="text-gray-600 mb-6">
          No tienes permisos para acceder a este recurso.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Volver al inicio
          </Link>
          <Link
            to="/login"
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition"
          >
            Iniciar sesión
          </Link>
        </div>
      </div>
    </div>
  )
}
