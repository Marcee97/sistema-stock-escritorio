import { useState, useRef, useEffect } from "react";
import "../styles/home.css";
export const Home = () => {

const [onReservas, setOnReservas] = useState(true)
const [bicis, setBicis] = useState([])
const [nombre, setNombre] = useState("")
const [apellido, setApellido] = useState("")
const [modelo, setModelo] = useState("")
const [sena, setSena] = useState(0)
const inputNombreRef = useRef(null)
useEffect(() => {
  if(!onReservas){
    inputNombreRef.current.focus()
  }
}, [onReservas])

useEffect(() => {
window.api.getBicis().then(setBicis);
}, [])

const addBici = async () => {
  const newBike = await window.api.addBici({
    nombre,
    apellido,
    modelo,
    sena
  })
  console.log(newBike)
  setNombre("")
  setNombre("")
  setModelo("")
  setSena("")

}

  return (
    <section className="home">
      <div className="cont-home">
        <div className="articles-home articles-home-total">
          <h3>Total: 1221</h3>
        </div>{" "}


        <div className={onReservas ? "articles-home-reservas" : "article-home-reservas active"}>
          <div className="cabecera-reservas">

          <h3>Crear Reserva</h3>
          <button className="btn-home-reserva" onClick={()=> setOnReservas(prev => !prev)} title="Crear nueva reserva">Add</button>
          </div>
          <article className={onReservas ? "cont-inputs-reservas active-inputs-reservas" : "cont-inputs-reservas"}>
            <input type="text" className="input-reservas" placeholder="Nombre" onChange={(e)=> setNombre(e.target.value) } ref={inputNombreRef} />
            <input type="text" className="input-reservas" placeholder="Apellido" onChange={(e)=> setApellido(e.target.value)} />
            <input type="text" className="input-reservas" placeholder="Modelo" onChange={(e)=> setModelo(e.target.value)}/>
            <input type="text" className="input-reservas" placeholder="Seña" onChange={(e)=> setSena(Number(e.target.value))}/>
          </article>
           <button onClick={addBici} className={onReservas ? "btn-home-registro" : "btn-home-registro active-btn-registro"}>Registrar</button>
        </div>{" "}
      </div>
      <div className="articles-historial">
        <h3>Reservas</h3>
        <article className="historial-ventas">
{bicis.map((bici) => (
  <div key={bici.id} className="cont-item-ventas">
    <h4>{bici.nombre} {bici.apellido}</h4>

  <p> <span style={{color:"#f8f8f8ff"}}>{bici.modelo} {bici.sena}</span></p>
  </div>
))}      
        </article>
      </div>
    </section>
  );
};
