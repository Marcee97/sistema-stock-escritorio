import { useState } from "react";
import { AppContext } from "./AppContext.jsx";
import { useEffect } from "react";

export function AppProvider({ children }) {
  const [theme, setTheme] = useState("light");
  
  const [bicis, setBicis] = useState([]);
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [modelo, setModelo] = useState("");
  const [sena, setSena] = useState(0);
  const [onReservas, setOnReservas] = useState(true);
  const [onModalReservas, setOnModalReservas] = useState(false);
  const [biciAEliminar, setBiciAEliminar] = useState([]);

  const borrarReserva = () => {
    window.api.removeBici();
    console.log("Borrar Elemento Context");
  };

  const capitalizarPalabras = (texto) => {
    if (!texto) return "";
    return texto
      .toLowerCase()
      .split(" ")
      .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
      .join(" ");
  };

  //Funcion de prueba DEBE ELIMINARSE
  useEffect(() => {
    console.log(biciAEliminar);
  }, [biciAEliminar]);

  const value = {
    theme,
    setTheme,
    bicis,
    setBicis,
    borrarReserva,
    nombre,
    setNombre,
    apellido,
    setApellido,
    modelo,
    setModelo,
    setSena,
    sena,
    onReservas,
    setOnReservas,
    onModalReservas,
    setOnModalReservas,
    biciAEliminar,
    setBiciAEliminar,
    capitalizarPalabras,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
