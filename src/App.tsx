import useDigimon from "./hooks/usedigimon"
import Card from "./components/Card"
import "./App.css"

function App() {
  const { digimons, filtroNombre, setFiltroNombre, filtroNivel, setFiltroNivel } = useDigimon()

  const niveles = ["", "Fresh", "In Training", "Rookie", "Champion", "Ultimate", "Mega", "Armor"]

  return (
    <div>
      <h1>Examen</h1>

      <input
        type="text"
        placeholder="Buscar por nombre..."
        value={filtroNombre}
        onChange={(e) => setFiltroNombre(e.target.value)}
      />
      <select value={filtroNivel} onChange={(e) => setFiltroNivel(e.target.value)}>
        {niveles.map((p) => (
          <option key={p} value={p}>
            {p === "" ? "Todos los niveles" : p}
          </option>
        ))}
      </select>
      <button onClick={() => setFiltroNombre(filtroNombre)}>Buscar</button>

      <div className="grid">
        {digimons.map((p) => (
          <Card key={p.name} name={p.name} img={p.img} level={p.level} />
        ))}
      </div>
    </div>
  )
}

export default App