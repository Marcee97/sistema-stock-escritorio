import { useAppContext } from "../context/UseAppContext.jsx";
import "../styles/modalReservas.css";
export const ModalReservas = () => {
  const {
    nombre,
    apellido,
    modelo,
    borrarReserva,
    setOnModalReservas,
    onModalReservas,
    biciAEliminar,
    capitalizarPalabras
  } = useAppContext();
  return (
    <section className="modal-reservas">
    {biciAEliminar && (

      <div className="modal-reservas__cont">
          <h3 className="modal-reservas__title">Eliminar Reserva</h3>

          <p>{capitalizarPalabras(biciAEliminar.nombre)} {capitalizarPalabras(biciAEliminar.apellido)}</p>
          <p>{capitalizarPalabras(biciAEliminar.modelo)}</p>
          <p>{biciAEliminar.sena} $</p>
          <div className="modal-reservas__actions">
            <button
              className="modal-reservas__button modal-reservas__button--confirm"
              onClick={borrarReserva}
              >
              Borrar
            </button>
            <button
              className="modal-reservas__button modal-reservas__button--cancel"
              onClick={() => setOnModalReservas((prev) => !prev)}
              >
              Cancelar
            </button>
          </div>
        </div>
        )}
    
    </section>
  );
};
