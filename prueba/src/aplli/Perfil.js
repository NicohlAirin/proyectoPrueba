import React, { useState } from "react";

export default function Perfil() {
  // Estado para formulario
  const [formData, setFormData] = useState({
    nombre: "Nicohl Airin Campiño Polanco",
    identificacion: "1083870304",
    celular: "3228028974",
    correo: "nicholairin10@gmail.com",
    sexo: "Femenino",
    direccion: "Carrera 80p #75-33 sur",
    cargo: "Desarrolladora",
    id: "01",
    sede: "Américas, Bogotá-Colombia",
    fecha: "2023-02-15",
  });

  const [avatar, setAvatar] = useState(null);
  const [message, setMessage] = useState({ type: "", text: "" });

  // Manejar cambios en inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Manejar foto de perfil
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setAvatar(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Manejar submit
  const handleSubmit = (e) => {
    e.preventDefault();
    // Validar campos vacíos
    const isValid = Object.values(formData).every((val) => val.trim() !== "");

    if (isValid) {
      setMessage({ type: "success", text: "✅ Cambios guardados exitosamente." });
      // Aquí podrías hacer un fetch al backend para guardar los datos
    } else {
      setMessage({ type: "error", text: "❌ Por favor complete todos los campos." });
    }
  };

  // Cerrar sesión
  const cerrarSesion = (e) => {
    e.preventDefault();
    if (window.confirm("¿Estás seguro de cerrar sesión?")) {
      localStorage.clear();
      window.location.href = "1InicioPlataformaBienvenidaHTML.html";
    }
  };

  return (
    <>
      <style>{`
        body {
          font-family: 'Segoe UI', sans-serif;
          margin: 0;
          display: flex;
          background-image: url('imagenes/Fondo_rosa_salmon.jpg');
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          background-attachment: fixed;
        }
        aside {
          background: #f8f5f2;
          width: 250px;
          padding: 30px 20px;
          border-right: 1px solid #ddd;
        }
        aside nav a {
          display: block;
          padding: 15px 10px;
          color: #333;
          text-decoration: none;
          border-left: 3px solid transparent;
          margin-bottom: 10px;
        }
        aside nav a.active,
        aside nav a:hover {
          background-color: #ffe5e0;
          border-left: 3px solid #fca5a5;
        }
        .main { flex: 1; padding: 30px; }
        .profile-section { max-width: 800px; margin: auto; }
        .avatar-container {
          display: flex; align-items: center; justify-content: center;
          gap: 15px; margin-bottom: 20px; flex-wrap: wrap;
        }
        .avatar {
          width: 120px; height: 120px; border-radius: 50%;
          background-color: #f2f2f2; overflow: hidden;
          display: flex; align-items: center; justify-content: center;
          font-size: 40px; cursor: pointer; border: 2px solid #ccc;
        }
        .avatar img { width: 100%; height: 100%; object-fit: cover; }
        .upload-btn {
          background-color: #f4a896; color: white; border: none;
          padding: 10px 16px; border-radius: 6px; cursor: pointer; font-size: 14px;
        }
        .upload-btn:hover { background-color: #e58c7f; }
        label { display: block; margin-top: 15px; font-weight: bold; }
        input {
          width: 100%; padding: 10px; margin-top: 5px;
          border-radius: 8px; border: 1px solid #ccc;
        }
        .section-title {
          border-top: 1px solid #ccc;
          margin-top: 30px; padding-top: 20px;
          font-size: 18px; font-weight: bold;
        }
        button[type="submit"] {
          background-color: #fca5a5; color: white;
          padding: 12px 30px; border: none; border-radius: 25px;
          font-size: 16px; margin-top: 25px; cursor: pointer;
        }
        .message {
          margin-top: 20px; padding: 15px; border-radius: 8px;
        }
        .success { background-color: #d1fae5; color: #065f46; }
        .error { background-color: #fee2e2; color: #991b1b; }
      `}</style>

      <aside>
        <img
          src="imagenes/milogo.jpg"
          alt="Logo"
          style={{ width: "120px", display: "block", margin: "0 auto 30px" }}
        />
        <nav>
          <a className="active" href="5PerfilHTML.html">👤 Perfil</a>
          <a href="4DashboardHTML.html">🪟 Paneles</a>
          <a href="6MisDocumentosHTML.html">📄 Documentos</a>
          <a href="9PersonalHTML.html">🧑 Personal</a>
          <a href="12AyudaEnLoginHTML.html">❓ Ayuda</a>
          <a href="1InicioPlataformaBienvenidaHTML.html" onClick={cerrarSesion}>
            🔓 Cerrar Sesión
          </a>
        </nav>
      </aside>

      <div className="main">
        <div className="topbar">
          <span>👤 Administrador</span>
        </div>
        <h2>PERFIL</h2>
        <p>Bienvenid@ de nuevo.</p>

        <div className="profile-section">
          <div className="avatar-container">
            <div className="avatar">
              {avatar ? <img src={avatar} alt="Foto de perfil" /> : <span>👩‍💼</span>}
            </div>
            <label htmlFor="fileInput" className="upload-btn">Cargar foto</label>
            <input
              type="file"
              id="fileInput"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
          </div>

          <form onSubmit={handleSubmit}>
            <label>Nombre completo
              <input type="text" name="nombre" value={formData.nombre} onChange={handleChange}/>
            </label>
            <label>Identificación
              <input type="text" name="identificacion" value={formData.identificacion} onChange={handleChange}/>
            </label>
            <label>Celular
              <input type="text" name="celular" value={formData.celular} onChange={handleChange}/>
            </label>
            <label>Correo Electrónico
              <input type="email" name="correo" value={formData.correo} onChange={handleChange}/>
            </label>
            <label>Sexo
              <input type="text" name="sexo" value={formData.sexo} onChange={handleChange}/>
            </label>
            <label>Dirección
              <input type="text" name="direccion" value={formData.direccion} onChange={handleChange}/>
            </label>

            <div className="section-title">Información Laboral</div>

            <label>Cargo
              <input type="text" name="cargo" value={formData.cargo} onChange={handleChange}/>
            </label>
            <label>ID asignado
              <input type="text" name="id" value={formData.id} onChange={handleChange}/>
            </label>
            <label>Sede
              <input type="text" name="sede" value={formData.sede} onChange={handleChange}/>
            </label>
            <label>Fecha de ingreso
              <input type="date" name="fecha" value={formData.fecha} onChange={handleChange}/>
            </label>

            <button type="submit">Guardar cambios</button>

            {message.text && (
              <div className={`message ${message.type}`}>{message.text}</div>
            )}
          </form>
        </div>
      </div>
    </>
  );
}
