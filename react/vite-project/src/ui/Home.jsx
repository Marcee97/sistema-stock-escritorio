import { useState, useRef, useEffect } from "react";
import { Reservas } from "../ui/Reservas.jsx";

import "../styles/home.css";
import { useAppContext } from "../context/UseAppContext.jsx";
export const Home = () => {

const {theme} = useAppContext();

useEffect(() => {
console.log("the", theme)
}, [])
  const [onReservas, setOnReservas] = useState(true);
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [modelo, setModelo] = useState("");
  const [sena, setSena] = useState(0);
  const inputNombreRef = useRef(null);
  useEffect(() => {
    if (!onReservas) {
      inputNombreRef.current.focus();
    }
  }, [onReservas]);

  const addBici = async () => {
    const newBike = await window.api.addBici({
      nombre,
      apellido,
      modelo,
      sena,
    });
    console.log(newBike);
    setNombre("");
    setNombre("");
    setModelo("");
    setSena("");
  };

  return (
    <section className="home">
      
      <div className="cont-home">
        <div className="articles-home articles-home-total">
          <h3>Total: 1221</h3>
        </div>{" "}
        <div
          className={
            onReservas
              ? "articles-home-reservas"
              : "article-home-reservas active"
          }
        >
          <div className="cabecera-reservas">
            <h3>Crear Reserva</h3>
            <button
              className="btn-home-reserva"
              onClick={() => setOnReservas((prev) => !prev)}
              title="Crear nueva reserva"
            >
              Add
            </button>
          </div>
          <article
            className={
              onReservas
                ? "cont-inputs-reservas active-inputs-reservas"
                : "cont-inputs-reservas"
            }
          >
            <input
              type="text"
              className="input-reservas"
              placeholder="Nombre"
              onChange={(e) => setNombre(e.target.value)}
              ref={inputNombreRef}
            />
            <input
              type="text"
              className="input-reservas"
              placeholder="Apellido"
              onChange={(e) => setApellido(e.target.value)}
            />
            <input
              type="text"
              className="input-reservas"
              placeholder="Modelo"
              onChange={(e) => setModelo(e.target.value)}
            />
            <input
              type="text"
              className="input-reservas"
              placeholder="Seña"
              onChange={(e) => setSena(Number(e.target.value))}
            />
          </article>
          <button
            onClick={addBici}
            className={
              onReservas
                ? "btn-home-registro"
                : "btn-home-registro active-btn-registro"
            }
          >
            Registrar
          </button>
        </div>{" "}
        <Reservas />
      </div>
      
    </section>
  );
};
