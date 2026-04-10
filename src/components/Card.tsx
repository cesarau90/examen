import "./Card.css"

interface Props {
  name: string
  img: string
  level: string
}

function Card({ name, img, level }: Props) {
  const nivelClase = "nivel-" + level.replace(" ", "")

  return (
    <div className={`card ${nivelClase}`}>
      <img src={img} alt={name} />
      <h3>{name}</h3>
      <p>Nivel: {level}</p>
    </div>
  )
}

export default Card