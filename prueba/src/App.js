// App.js
import React, { useState } from "react";
import "./App.css";
import "primeicons/primeicons.css";
import Login from "./aplli/login";
import Perfil from "./aplli/Perfil";

export default function App() {
  const [logueado, setLogueado] = useState(false);

  return (
    <div className="App">
      {logueado ? (
        <Perfil onLogout={() => setLogueado(false)} />
      ) : (
        <Login onLogin={() => setLogueado(true)} />
      )}
    </div>
  );
}
