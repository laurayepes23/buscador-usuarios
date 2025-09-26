import { useState } from "react"
import { useAuth } from "../context/AuthContext.jsx"

export default function Login() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false) 
  const { login } = useAuth()

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true) 
    setTimeout(() => {
      login(username, password) // ejecutar login real después de 1s
      setLoading(false)
    },1000)
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      {loading ? (
        
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-600">Iniciando sesión...</p>
        </div>
      ) : (

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 max-w-sm w-full bg-white p-6 rounded shadow-md"
        >
          <h2 className="text-2xl font-bold text-center">LOGIN PAGE</h2>
          <label className="font-semibold" htmlFor="username">Username:</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border border-gray-300 rounded p-2"
            type="text"
            id="username"
          />
          <label className="font-semibold" htmlFor="password">Password:</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 rounded p-2"
            type="password"
            id="password"
          />
          <button
            className="bg-blue-500 text-white rounded p-2 hover:bg-blue-600 transition"
            type="submit"
          >
            Login
          </button>
        </form>
      )}
    </div>
  )
}
