import "../styles/menu.css";

import { FiMenu } from "react-icons/fi";
export const Menu = () => {
  return (
    <nav className="menu">
      <FiMenu size={45} />
      <h1>RioIV-Bikes</h1>
    </nav>
  );
};
