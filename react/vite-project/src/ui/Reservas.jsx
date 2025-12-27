import { useEffect, useState } from "react";
import { SlArrowDown } from "react-icons/sl";
import { MdDeleteOutline } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import { FaHandshake } from "react-icons/fa";

import { useAppContext } from "../context/UseAppContext.jsx";
import "../styles/reservas.css";
import { ModalReservas } from "./ModalReservas.jsx";

export const Reservas = () => {

const {borrarReserva} = useAppContext();


  const [bicis, setBicis] = useState([]);
  const [activeItem, setActiveItem] = useState(null);
  useEffect(() => {
    window.api.getBicis().then(setBicis);
  }, []);

  useEffect(() => {
    console.log(activeItem);
  }, [activeItem]);

  return (
    <div className="articles-historial">
      <h3>Reservas</h3>
      <article className="historial-ventas">
        {bicis.map((bici) => (
          <div
            key={bici.id}
            className={
              activeItem === bici.id
                ? "cont-item-ventas item-active"
                : "cont-item-ventas"
            }
          >
            <div className="item-ventas-cabecera">
              <h4>
                {bici.nombre} {bici.apellido}
              </h4>
              <button
                className="btn-ventas-cabecera"
                onClick={() =>
                  setActiveItem(activeItem === bici.id ? null : bici.id)
                }
              >
                <SlArrowDown />
              </button>
            </div>

            <p className="cont-detalles-reserva">
              {" "}
              <span className="subtitle-modelo" title="Modelo">
                {bici.modelo} 
              </span>
              <span title="Seña">$ {bici.sena}</span>
            </p>
            <div className="cont-botones-inferiores-reservas">
              <CiEdit title="Editar reserva"/>
              <FaHandshake title="Completar Compra"/>
              <MdDeleteOutline title="Borrar Reserva" onClick={borrarReserva}/>
            </div>
          </div>
        ))}
      </article>
      <ModalReservas/>
    </div>
  );
};
