const HeaderTarea = ({ total, completadas }) => {
  const progreso = total > 0 ? Math.round((completadas / total) * 100) : 0;

  return (
    <header style={{ textAlign: "center", marginBottom: "2rem" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>
        📘 Gestor de Tareas de Desarrollo
      </h1>
      <p style={{ color: "#555" }}>Organiza tus actividades y alcanza tus metas</p>

      {/* Contenedor de estadísticas */}
      <div
        style={{
          marginTop: "2rem",
          background: "linear-gradient(to right, #4facfe, #00f2fe)",
          borderRadius: "12px",
          padding: "1.5rem",
          color: "white",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h3 style={{ textAlign: "left", marginBottom: "1rem" }}>
          Estadísticas de Progreso
        </h3>

        <div style={{ display: "flex", justifyContent: "space-around", marginBottom: "1rem" }}>
          <div>
            <h2>{total}</h2>
            <p>Total</p>
          </div>
          <div>
            <h2>{completadas}</h2>
            <p>Completadas</p>
          </div>
          <div>
            <h2>{progreso}%</h2>
            <p>Progreso</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeaderTarea;