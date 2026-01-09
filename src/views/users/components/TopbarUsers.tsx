import { useState, type KeyboardEvent } from "react";
import { useSearchParams } from "react-router-dom";

type TopbarUsersProps = {
  onOpenModal: (show: boolean) => void;
}

export default function TopbarUsers({ onOpenModal }: TopbarUsersProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  const [inputValue, setInputValue] = useState('');

  const resetSearch = () => {
    searchParams.set('page', '1')
    searchParams.set('limit', '10')
  }

  const handleSearch = (term: string) => {
    resetSearch()
    searchParams.set('search', term)
    setSearchParams(searchParams);
  }

  const handleClearSearch = () => {
    searchParams.delete('search');
    resetSearch()
    setSearchParams(searchParams);
    setInputValue('');
  };

  const handleEnterSearch = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return;
    if (!inputValue) {
      searchParams.delete('search');
      resetSearch()
    } else {
      resetSearch()
      searchParams.set('search', inputValue)
    }
    setSearchParams(searchParams);
  }

  return (
    <div className="flex justify-between items-center space-x-4 p-4 bg-white shadow-md rounded-lg mb-4">
      <div className="flex items-center space-x-2 w-full md:w-1/3">
        <input
          type="text"
          placeholder="Buscar nombre, apellido, email"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleEnterSearch}
          className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="button"
          className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-lg cursor-pointer"
          onClick={() => handleSearch(inputValue)}
          title="Buscar..."
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
        </button>

        <button
          type="button"
          className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg cursor-pointer"
          onClick={handleClearSearch}
          title="Limpiar búsqueda"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
          </svg>

        </button>
      </div>

      <div className="flex items-center space-x-2 w-full md:w-1/4">
        <select
          className="px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-500 w-full"
        >
          <option value="">Filtrar por Rol</option>
          <option value="admin">Administrador</option>
          <option value="editor">Editor</option>
          <option value="viewer">Visualizador</option>
        </select>
      </div>

      <button
        type="button"
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-md font-bold flex gap-1 items-center cursor-pointer"
        onClick={() => onOpenModal(true)}
      >
        Agregar Usuario
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.766Z" />
        </svg>
      </button>
    </div>
  )
}
