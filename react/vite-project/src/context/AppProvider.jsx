import { useState } from "react";
import { AppContext } from "./AppContext.jsx";


export function AppProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const borrarReserva = ()=> {
    window.api.removeBici()
    console.log("Borrar Elemento Context")
  }

  const value = {
   
    theme,
    setTheme,
    borrarReserva

  };

  
  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}
