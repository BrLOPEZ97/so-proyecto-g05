function Navbar({ sprintActivo, setSprintActivo }) {
  return (
    <header className="navbar">
      <div className="navbar-titulo">
        <span>G05</span>
        <h1>Sistemas Operativos — Brayan Eduardo López</h1>
      </div>

      <nav className="navbar-botones">
        <button
          className={sprintActivo === "sprint0" ? "activo" : ""}
          onClick={() => setSprintActivo("sprint0")}
        >
          Sprint 0
        </button>

        <button
          className={sprintActivo === "sprint1" ? "activo" : ""}
          onClick={() => setSprintActivo("sprint1")}
        >
          Sprint 1
        </button>

        <a
          href="https://github.com/BrLOPEZ97/so-proyecto-g05"
          target="_blank"
          rel="noreferrer"
          style={{
            color: "#58a6ff",
            textDecoration: "none",
            fontWeight: "600",
            alignSelf: "center",
            marginLeft: "10px",
          }}
        >
          Repositorio GitHub ↗
        </a>
      </nav>
    </header>
  );
}

function TarjetaVM({ nombre, so, recursos, particiones, red, snapshot }) {
  return (
    <article className="bento-card">
      <div className="card-header">
        <h3>{nombre}</h3>
        <span className="badge-so">{so}</span>
      </div>
      <ul className="lista-specs">
        <li>
          <strong>Recursos:</strong> {recursos}
        </li>
        <li>
          <strong>Particiones y justificación:</strong> {particiones}
        </li>
        <li>
          <strong>Red:</strong> {red}
        </li>
        <li>
          <strong>Snapshot:</strong> <code>{snapshot}</code>
        </li>
      </ul>
    </article>
  );
}

function TarjetaEnlace({ titulo, descripcion, textoBoton, url }) {
  return (
    <article className="bento-card card-enlace">
      <div>
        <h3>{titulo}</h3>
        <p>{descripcion}</p>
      </div>
      <a href={url} target="_blank" rel="noreferrer" className="btn-accion">
        {textoBoton}
      </a>
    </article>
  );
}

const evidenciasSprint1 = [
  {
    id: 1,
    titulo: "01. Particionado manual (g05-grafica)",
    archivo: "capturas/01-particiones-grafica.png",
  },
  {
    id: 2,
    titulo: "02. Almacenamiento y fstab (g05-grafica)",
    archivo: "capturas/02-almacenamiento-grafica.png",
  },
  {
    id: 3,
    titulo: "03. Software y multitarea (g05-grafica)",
    archivo: "capturas/03-software-grafica.png",
  },
  {
    id: 4,
    titulo: "04. Particionado manual (g05-consola)",
    archivo: "capturas/04-particiones-consola.png",
  },
  {
    id: 5,
    titulo: "05. Almacenamiento y fstab (g05-consola)",
    archivo: "capturas/05-almacenamiento-consola.png",
  },
  {
    id: 6,
    titulo: "06. Editores y herramientas (g05-consola)",
    archivo: "capturas/06-software-consola.png",
  },
  {
    id: 7,
    titulo: "07. Conectividad de red (g05-consola)",
    archivo: "capturas/07-red-consola.png",
  },
  {
    id: 8,
    titulo: "08. Red Host-Only y SSH activo",
    archivo: "capturas/08-red-ssh-grafica.png",
  },
  {
    id: 9,
    titulo: "09. Snapshot instalacion-limpia (g05-grafica)",
    archivo: "capturas/09-snapshot-grafica.png",
  },
  {
    id: 10,
    titulo: "10. Snapshot instalacion-limpia (g05-consola)",
    archivo: "capturas/10-snapshot-consola.png",
  },
  {
    id: 11,
    titulo: "11. Herramientas make, rsync y curl (g05-consola)",
    archivo: "capturas/11-consola_herramientas.png",
  },
  {
    id: 12,
    titulo: "12. Ping de consola hacia gráfica (192.168.56.101)",
    archivo: "capturas/12-consola_ping_grafica.png",
  },
  {
    id: 13,
    titulo: "13. Código de sprint YN05-F24Q (g05-grafica)",
    archivo: "capturas/13-grafica_codigo.png",
  },
  {
    id: 14,
    titulo: "14. Código de sprint YN05-F24Q (g05-consola)",
    archivo: "capturas/14-consola_codigo.png",
  },
];

function GaleriaCapturas() {
  return (
    <section style={{ marginTop: "36px" }}>
      <h2 className="titulo-seccion">Evidencias Fotográficas (14 Capturas)</h2>
      <div className="grid-vms">
        {evidenciasSprint1.map((item) => (
          <article key={item.id} className="bento-card card-captura">
            <h4>{item.titulo}</h4>
            <img src={item.archivo} alt={item.titulo} />
          </article>
        ))}
      </div>
    </section>
  );
}

function App() {
  const [sprintActivo, setSprintActivo] = React.useState("sprint1");

  return (
    <div>
      <Navbar sprintActivo={sprintActivo} setSprintActivo={setSprintActivo} />

      <main className="contenedor">
        {sprintActivo === "sprint0" && (
          <div>
            <h2 className="titulo-seccion">
              Sprint 0: Planeación y Ficha de Versión
            </h2>
            <div className="grid-vms">
              <TarjetaEnlace
                titulo="Plan de Trabajo"
                descripcion="Cronograma, metodología y alcance del proyecto Grupo 05."
                textoBoton="Ver plan-de-trabajo.md"
                url="https://github.com/BrLOPEZ97/so-proyecto-g05/blob/main/plan/plan-de-trabajo.md"
              />
              <TarjetaEnlace
                titulo="Ficha de Versión"
                descripcion="Especificaciones iniciales de sistemas operativos y entorno."
                textoBoton="Ver ficha-version.md"
                url="https://github.com/BrLOPEZ97/so-proyecto-g05/blob/main/plan/ficha-version.md"
              />
            </div>
          </div>
        )}

        {sprintActivo === "sprint1" && (
          <div>
            <h2 className="titulo-seccion">
              Sprint 1: Arquitectura de Máquinas Virtuales
            </h2>

            <div className="grid-vms">
              <TarjetaVM
                nombre="g05-grafica"
                so="Zorin OS 18.1 Core"
                recursos="4096 MB RAM · 2 CPUs · 25 GB Disco"
                particiones="/ (15 GB para sistema operativo y apps gráficas), swap (2 GB como respaldo de memoria RAM), /home (8 GB para archivos y perfiles de usuario)"
                red="NAT (10.0.2.15) + Host-Only (192.168.56.101)"
                snapshot="instalacion-limpia"
              />
              <TarjetaVM
                nombre="g05-consola"
                so="Fedora Server 45"
                recursos="2048 MB RAM · 2 CPUs · 25 GB Disco"
                particiones="biosboot (2 MB arranque BIOS), / (9 GB para sistema base y paquetes), /var (10 GB dedicados a logs, contenedores y datos variables), swap (2 GB intercambio), /home (4 GB para scripts y usuario)"
                red="NAT (10.0.2.15) + Host-Only (192.168.56.102)"
                snapshot="instalacion-limpia"
              />
            </div>

            <div className="grid-vms" style={{ marginTop: "20px" }}>
              <TarjetaEnlace
                titulo="Código de Sprint 1"
                descripcion="Token asignado de verificación (YN05-F24Q) presente en el repo y en el home de ambas VMs."
                textoBoton="Ver codigo_sprint1.txt"
                url="codigo_sprint1.txt"
              />
              <TarjetaEnlace
                titulo="Video de Sustentación"
                descripcion="Demostración continua de máximo 3 minutos con cámara, nombre y evidencias."
                textoBoton="Ver video en YouTube"
                url="PEGA_AQUI_TU_LINK_DE_YOUTUBE"
              />
            </div>

            <GaleriaCapturas />
          </div>
        )}
      </main>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
