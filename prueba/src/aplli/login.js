import React, { useState } from "react";

export default function Login() {
  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:8080/plataformaEmpresarial/LoginServlet",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          credentials: "include", // 🔑 permite cookies de sesión
          body: new URLSearchParams({
            usuario: usuario,
            contrasena: contrasena,
          }),
        }
      );

      // Capturar la respuesta como texto para debug
      const text = await response.text();
      console.log("📩 Respuesta cruda del servidor:", text);

      let data;
      try {
        data = JSON.parse(text); // Intentar parsear JSON
      } catch {
        throw new Error("El servidor no devolvió JSON válido.");
      }

      if (data.success) {
        setError("");

        // Guardar datos en localStorage (sesión básica)
        localStorage.setItem("usuario", data.usuario);
        localStorage.setItem("id_empleado", data.id_empleado);

        alert("✅ Bienvenido " + data.usuario);

        // Redirigir al dashboard
        window.location.href = "/4DashboardHTML.html";
      } else {
        setError(data.message || "Usuario o contraseña incorrectos.");
      }
    } catch (error) {
      console.error("❌ Error de conexión:", error);
      setError("Error de conexión con el servidor.");
    }
  };

  return (
    <>
      <style>{`
        * { box-sizing: border-box; font-family: 'Inter', sans-serif; }

        body {
          background-image: url('imagenes/Fondo_rosa_salmon.jpg');
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          background-attachment: fixed;
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          margin: 0;
          padding: 1rem;
        }

        .container {
          background-color: #fff;
          padding: 3rem 4rem;        
          border-radius: 1rem;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
          width: 100%;
          max-width: 900px;          
          transition: all 0.3s ease;
        }

        h2 {
          text-align: center;
          color: #2c3e50;
          margin-bottom: 1.5rem;
        }

        .form-group {
          margin-bottom: 1rem;
        }

        label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 600;
        }

        input[type="text"],
        input[type="password"] {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid #ccc;
          border-radius: 0.5rem;
        }

        .btn {
          width: 100%;
          padding: 0.75rem;
          background-color: #ff9e89;
          color: white;
          border: none;
          border-radius: 0.5rem;
          font-weight: bold;
          cursor: pointer;
        }

        .btn:hover {
          background-color: #fc7c5f;
        }

        .error-message {
          color: #e74c3c;
          font-size: 0.9rem;
          margin-bottom: 1rem;
          display: block;
          text-align: center;
        }

        .btn-volver-container {
          display: flex;
          justify-content: flex-end;
          margin-bottom: 20px;
        }

        .btn-volver {
          background-color: #ffe5e0;
          color: #333;
          padding: 8px 16px;
          border: none;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
          transition: background-color 0.2s ease;
        }

        .btn-volver:hover {
          background-color: #fca5a5;
          color: white;
        }
      `}</style>

      <div className="container">
        <div className="btn-volver-container">
          <a href="1InicioPlataformaBienvenidaHTML.html" className="btn-volver">
            ← Volver
          </a>
        </div>

        <form id="loginForm" className="form-section active" onSubmit={handleSubmit}>
          <h2>Iniciar Sesión</h2>

          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label htmlFor="usuario">Usuario</label>
            <input
              type="text"
              id="usuario"
              name="usuario"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contrasena">Contraseña</label>
            <input
              type="password"
              id="contrasena"
              name="contrasena"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn">Ingresar</button>
        </form>
      </div>
    </>
  );
}
