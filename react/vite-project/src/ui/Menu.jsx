import "../styles/menu.css";

import { FiMenu } from "react-icons/fi";
export const Menu = () => {
  return (
    <nav className="menu">
      <FiMenu size={45} />
      <h1>Modelo</h1>
    </nav>
  );
};
