import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext' 

export default function SearchInput({ onSearch }) {
  const [query, setQuery] = useState('')
  const { logout } = useAuth() 

  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearch(query)
    }, 500)

    return () => clearTimeout(timeout)
  }, [query, onSearch])

  return (
    <div className="flex items-center gap-4">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1 p-2 border border-gray-300 rounded shadow transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
        type="text"
        placeholder="Buscar por nombre, perfil o intereses"
      />

      <button
        onClick={logout}
        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded shadow"
      >
        Cerrar sesión
      </button>
    </div>
  )
}
