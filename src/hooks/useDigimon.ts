import { useState, useEffect } from "react"

interface Digimon {
  name: string
  img: string
  level: string
}

const useDigimon = () => {
  const [todos, setTodos] = useState<Digimon[]>([])
  const [filtroNombre, setFiltroNombre] = useState("")
  const [filtroNivel, setFiltroNivel] = useState("")

  useEffect(() => {
    const traerDigimons = async () => {
      try {
        const respuesta = await fetch("https://digimon-api.vercel.app/api/digimon")
        const datos: Digimon[] = await respuesta.json()
        setTodos(datos)
      } catch (error) {
        console.error("Error al traer los datos", error)
      }
    }
    traerDigimons()
  }, [])

  const digimonsFiltrados = todos
    .filter((p) => p.name.toLowerCase().includes(filtroNombre.toLowerCase()))
    .filter((p) => filtroNivel === "" || p.level === filtroNivel)

  return {
    digimons: digimonsFiltrados,
    filtroNombre,
    setFiltroNombre,
    filtroNivel,
    setFiltroNivel
  }
}

export default useDigimon