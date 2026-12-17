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

        <button
          className={sprintActivo === "sprint2" ? "activo" : ""}
          onClick={() => setSprintActivo("sprint2")}
        >
          Sprint 2
        </button>

        <button
          className={sprintActivo === "sprint3" ? "activo" : ""}
          onClick={() => setSprintActivo("sprint3")}
        >
          Sprint 3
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
  { id: 1, titulo: "01. Particionado manual (g05-grafica)", archivo: "capturas/01-particiones-grafica.png" },
  { id: 2, titulo: "02. Almacenamiento y fstab (g05-grafica)", archivo: "capturas/02-almacenamiento-grafica.png" },
  { id: 3, titulo: "03. Software y multitarea (g05-grafica)", archivo: "capturas/03-software-grafica.png" },
  { id: 4, titulo: "04. Particionado manual (g05-consola)", archivo: "capturas/04-particiones-consola.png" },
  { id: 5, titulo: "05. Almacenamiento y fstab (g05-consola)", archivo: "capturas/05-almacenamiento-consola.png" },
  { id: 6, titulo: "06. Editores y herramientas (g05-consola)", archivo: "capturas/06-software-consola.png" },
  { id: 7, titulo: "07. Conectividad de red (g05-consola)", archivo: "capturas/07-red-consola.png" },
  { id: 8, titulo: "08. Red Host-Only y SSH activo", archivo: "capturas/08-red-ssh-grafica.png" },
  { id: 9, titulo: "09. Snapshot instalacion-limpia (g05-grafica)", archivo: "capturas/09-snapshot-grafica.png" },
  { id: 10, titulo: "10. Snapshot instalacion-limpia (g05-consola)", archivo: "capturas/10-snapshot-consola.png" },
  { id: 11, titulo: "11. Herramientas make, rsync y curl (g05-consola)", archivo: "capturas/11-consola_herramientas.png" },
  { id: 12, titulo: "12. Ping de consola hacia gráfica (192.168.56.101)", archivo: "capturas/12-consola_ping_grafica.png" },
  { id: 13, titulo: "13. Código de sprint YN05-F24Q (g05-grafica)", archivo: "capturas/13-grafica_codigo.png" },
  { id: 14, titulo: "14. Código de sprint YN05-F24Q (g05-consola)", archivo: "capturas/14-consola_codigo.png" },
];

const evidenciasSprint2 = [
  {
    id: 1,
    titulo: "01. Usuarios, grupo proyecto y permisos SGID en /srv/proyecto",
    archivo: "capturas/s2_01_usuarios_permisos.png",
    comandos: "groupadd proyecto · useradd -G proyecto · mkdir /srv/proyecto · chmod 2770 /srv/proyecto · id · getent group proyecto",
    explicacion: "Se crea el grupo colaborativo proyecto y el directorio /srv/proyecto con bit SGID (2770), garantizando lectura/escritura al grupo y bloqueando el acceso a usuarios externos.",
  },
  {
    id: 2,
    titulo: "02. Privilegios sudo (wheel), sudo denegado, chmod y chown",
    archivo: "capturas/s2_02_sudo_chmod_chown.png",
    comandos: "usermod -aG wheel · sudo whoami · chmod 640 · chown :proyecto",
    explicacion: "En Fedora Server 45 el grupo de administradores es wheel. Se demuestra ejecución privilegiada con sudo, denegación a usuario sin permisos y cambio de dueño/permisos.",
  },
  {
    id: 3,
    titulo: "03a. Configuración de firewalld y servicio web en puerto 8080",
    archivo: "capturas/s2_03a_firewall_estado.png",
    comandos: "firewall-cmd --state · firewall-cmd --list-all · python3 -m http.server 8080",
    explicacion: "Se verifica firewalld activo permitiendo únicamente SSH por defecto mientras se levanta un servidor HTTP de prueba en el puerto 8080.",
  },
  {
    id: 4,
    titulo: "03b. Pruebas de conectividad curl al puerto 8080 (bloqueado vs permitido)",
    archivo: "capturas/s2_03b_firewall_curl.png",
    comandos: "curl http://192.168.56.102:8080 · firewall-cmd --add-port=8080/tcp --permanent && firewall-cmd --reload",
    explicacion: "Desde g05-grafica la petición curl falla inicialmente por bloqueo del firewall y responde correctamente tras habilitar el puerto 8080/tcp.",
  },
  {
    id: 5,
    titulo: "04a. Acceso remoto SSH mediante llave pública sin contraseña",
    archivo: "capturas/s2_04a_ssh_sin_clave.png",
    comandos: "ssh-keygen -t ed25519 · ssh-copy-id brayan@192.168.56.102 · ssh brayan@192.168.56.102",
    explicacion: "Se genera el par de llaves en Zorin OS, se instala la llave pública en authorized_keys de Fedora y se inicia sesión remota sin contraseña.",
  },
  {
    id: 6,
    titulo: "04b. Actualización de paquetes del sistema con sudo dnf upgrade",
    archivo: "capturas/s2_04b_dnf_upgrade.png",
    comandos: "sudo dnf upgrade -y",
    explicacion: "Actualización completa de repositorios y paquetes del sistema operativo en g05-consola.",
  },
  {
    id: 7,
    titulo: "05. Script gráfico y lanzador .desktop en g05-grafica",
    archivo: "capturas/s2_05_script_grafico.png",
    comandos: "chmod +x ~/script_grafico.sh · ~/.local/share/applications/auditoria.desktop",
    explicacion: "Script Bash con función, condicional if, ciclo for y comentarios ejecutado directamente desde el menú de aplicaciones mediante su lanzador .desktop.",
  },
  {
    id: 8,
    titulo: "06. Script CLI auditor_cli.sh con validación de argumentos (exit 1 / 0)",
    archivo: "capturas/s2_06_script_cli.png",
    comandos: "./auditor_cli.sh (exit 1) · ./auditor_cli.sh /srv/proyecto (exit 0)",
    explicacion: "Script de consola que valida argumentos de entrada y existencia de rutas, retornando exit 1 ante error y exit 0 al completar el respaldo/auditoría.",
  },
  {
    id: 9,
    titulo: "07a. Gestión de procesos: proceso zombi (Z) y proceso padre (S)",
    archivo: "capturas/s2_07a_procesos_zombi.png",
    comandos: "python3 zombi.py & · ps -eo pid,ppid,stat,comm",
    explicacion: "El proceso hijo finaliza con os._exit(0) mientras el padre duerme 60s sin llamar a wait(), dejando al hijo en estado Z (zombi) en la tabla de procesos.",
  },
  {
    id: 10,
    titulo: "07b. Prioridades nice/renice, pgrep, /proc, pstree y estado R",
    archivo: "capturas/s2_07b_procesos_nice_pstree.png",
    comandos: "nice -n 10 · renice -n 5 · pgrep · pstree · cat /proc/<PID>/status",
    explicacion: "Inspección de jerarquía de procesos, lectura directa del sistema de archivos virtual /proc, ajuste de prioridad CPU y observación de estado R (ejecución).",
  },
  {
    id: 11,
    titulo: "07c. Suspensión de procesos con señales (kill -STOP, estado T)",
    archivo: "capturas/s2_07c_procesos_estado_T.png",
    comandos: "kill -STOP <PID> · ps -eo pid,stat,comm · kill -CONT <PID>",
    explicacion: "Envío de señal SIGSTOP para pausar la ejecución de un proceso (estado T) y posterior reanudación o terminación.",
  },
  {
    id: 12,
    titulo: "08a. Grupo docker sin sudo, docker ps y almacenamiento /var/lib/docker",
    archivo: "capturas/s2_08a_docker_grupo_dir.png",
    comandos: "sudo usermod -aG docker $USER · docker ps · docker info | grep 'Docker Root Dir' · df -h /var/lib/docker",
    explicacion: "El usuario ejecuta docker ps sin sudo tras agregarse al grupo docker (equivalente a root por acceso al socket /var/run/docker.sock) y se verifica /var/lib/docker.",
  },
  {
    id: 13,
    titulo: "08b. Verificación de Docker Engine (docker version y hello-world)",
    archivo: "capturas/s2_08b_docker_version_hello.png",
    comandos: "systemctl is-active docker · docker version · docker run hello-world",
    explicacion: "Comprobación del servicio Docker Engine activo y ejecución exitosa del contenedor de prueba hello-world.",
  },
];

const evidenciasSprint3 = [
  {
    id: 1,
    titulo: "00a. Código de Sprint 3 (g05-consola)",
    archivo: "capturas/s3_00a_codigo_consola.png",
    comandos: "cat ~/codigo_sprint3.txt && date",
    explicacion: "Verificación del código de Sprint 3 (YN05-CCTC) almacenado en el directorio personal de la VM de consola.",
  },
  {
    id: 2,
    titulo: "00b. Código de Sprint 3 (g05-grafica)",
    archivo: "capturas/s3_00b_codigo_grafica.png",
    comandos: "cat ~/codigo_sprint3.txt && date",
    explicacion: "Verificación del código de Sprint 3 (YN05-CCTC) almacenado en el directorio personal de la VM gráfica.",
  },
  {
    id: 3,
    titulo: "01a. Dockerfile comentado (ubuntu:26.04)",
    archivo: "capturas/s3_01a_dockerfile.png",
    comandos: "cat Dockerfile",
    explicacion: "Dockerfile basado en ubuntu:26.04 que instala git, curl, nano y gcc con apt, crea el usuario sin privilegios g05user y documenta cada instrucción con comentarios.",
  },
  {
    id: 4,
    titulo: "01b. Construcción y listado de la imagen Docker",
    archivo: "capturas/s3_01b_build_images.png",
    comandos: "docker build -t brayanlopez11/g05-ubuntu:1.0 . && docker images",
    explicacion: "Construcción exitosa de la imagen personalizada y verificación en el repositorio local de imágenes Docker.",
  },
  {
    id: 5,
    titulo: "02a. Contenedor: docker run",
    archivo: "capturas/s3_02a_run.png",
    comandos: "docker run -it -d --name g05-contenedor brayanlopez11/g05-ubuntu:1.0",
    explicacion: "Crea e inicia un nuevo contenedor en segundo plano con terminal interactiva a partir de la imagen personalizada.",
  },
  {
    id: 6,
    titulo: "02b. Contenedor: docker ps",
    archivo: "capturas/s3_02b_ps.png",
    comandos: "docker ps",
    explicacion: "Lista los contenedores que se encuentran actualmente en ejecución junto con su ID, imagen y estado.",
  },
  {
    id: 7,
    titulo: "02c. Contenedor: docker exec",
    archivo: "capturas/s3_02c_exec.png",
    comandos: "docker exec g05-contenedor bash -c \"git --version && whoami\"",
    explicacion: "Ejecuta comandos dentro de un contenedor que ya está corriendo, comprobando herramientas instaladas y el usuario g05user.",
  },
  {
    id: 8,
    titulo: "02d. Contenedor: docker logs",
    archivo: "capturas/s3_02d_logs.png",
    comandos: "docker logs g05-contenedor",
    explicacion: "Muestra la salida estándar y de errores registrada por el proceso principal del contenedor.",
  },
  {
    id: 9,
    titulo: "02e. Contenedor: docker inspect",
    archivo: "capturas/s3_02e_inspect.png",
    comandos: "docker inspect g05-contenedor",
    explicacion: "Devuelve en formato JSON la configuración detallada del contenedor: red, estado, usuario, imagen y volúmenes.",
  },
  {
    id: 10,
    titulo: "02f. Contenedor: docker stop",
    archivo: "capturas/s3_02f_stop.png",
    comandos: "docker stop g05-contenedor",
    explicacion: "Detiene de forma ordenada un contenedor en ejecución enviando la señal SIGTERM.",
  },
  {
    id: 11,
    titulo: "02g. Contenedor: docker rm",
    archivo: "capturas/s3_02g_rm.png",
    comandos: "docker rm g05-contenedor",
    explicacion: "Elimina un contenedor detenido del sistema para liberar su nombre y recursos asociados.",
  },
  {
    id: 12,
    titulo: "03a. Docker Hub: publicación con docker push",
    archivo: "capturas/s3_03a_push.png",
    comandos: "docker push brayanlopez11/g05-ubuntu:1.0",
    explicacion: "Publicación de la imagen etiquetada como usuario/nombre:versión en el registro público de Docker Hub.",
  },
  {
    id: 13,
    titulo: "03b. Docker Hub: eliminación local y descarga con docker pull",
    archivo: "capturas/s3_03b_pull.png",
    comandos: "docker rmi brayanlopez11/g05-ubuntu:1.0 && docker pull brayanlopez11/g05-ubuntu:1.0",
    explicacion: "Comprobación de descarga limpia de la imagen desde Docker Hub tras borrarla del equipo local.",
  },
  {
    id: 14,
    titulo: "03c. Docker Hub: README público de la imagen",
    archivo: "capturas/s3_03c_dockerhub_readme.png",
    comandos: "https://hub.docker.com/r/brayanlopez11/g05-ubuntu",
    explicacion: "Documentación pública en Docker Hub con el nombre del grupo, distribución base, herramientas instaladas y comando docker run.",
  },
  {
    id: 15,
    titulo: "04a. Kubernetes: Minikube y kubectl get nodes",
    archivo: "capturas/s3_04a_nodes.png",
    comandos: "minikube start --driver=docker && kubectl get nodes",
    explicacion: "Clúster local Minikube iniciado con driver docker bajo usuario normal (sin sudo ni root) y nodo en estado Ready.",
  },
  {
    id: 16,
    titulo: "04b. Kubernetes: Deployment con 2 réplicas (kubectl get pods -o wide)",
    archivo: "capturas/s3_04b_pods_wide.png",
    comandos: "kubectl apply -f deployment-g05.yaml && kubectl get pods -o wide && date",
    explicacion: "Despliegue de 2 réplicas usando la imagen de Docker Hub con command: [\"sleep\", \"infinity\"], mostrando IP y nodo de cada pod en Running.",
  },
  {
    id: 17,
    titulo: "04c. Kubernetes: kubectl exec dentro del pod",
    archivo: "capturas/s3_04c_exec_pod.png",
    comandos: "kubectl exec g05-deployment-69b6bffc7f-c7ngw -- bash -c \"git --version && whoami\" && date",
    explicacion: "Verificación de git version 2.53.0 y usuario sin privilegios g05user ejecutándose dentro del pod.",
  },
  {
    id: 18,
    titulo: "04d. Kubernetes: escalamiento a 4 réplicas (antes de borrar pod)",
    archivo: "capturas/s3_04d_scale_antes.png",
    comandos: "kubectl scale deployment g05-deployment --replicas=4 && kubectl get pods && date",
    explicacion: "El Deployment escala correctamente de 2 a 4 pods en estado 1/1 Running.",
  },
  {
    id: 19,
    titulo: "04e. Kubernetes: borrado y autorrecreación del pod",
    archivo: "capturas/s3_04e_despues_borrar.png",
    comandos: "kubectl delete pod g05-deployment-69b6bffc7f-c7ngw && kubectl get pods && date",
    explicacion: "Al eliminar manualmente un pod, el controlador del Deployment (a través del ReplicaSet) detecta que solo hay 3 réplicas frente a las 4 deseadas y crea automáticamente un pod nuevo (g05-deployment-69b6bffc7f-j6wfs) para restaurar el estado deseado.",
  },
];

function GaleriaCapturas({ titulo, lista }) {
  return (
    <section style={{ marginTop: "36px" }}>
      <h2 className="titulo-seccion">{titulo}</h2>
      <div className="grid-vms">
        {lista.map((item) => (
          <article key={item.id} className="bento-card card-captura">
            <h4>{item.titulo}</h4>
            <img src={item.archivo} alt={item.titulo} />
            {item.comandos && (
              <p style={{ fontSize: "0.82rem", color: "#58a6ff", marginTop: "10px", fontFamily: "monospace" }}>
                <strong>Comandos:</strong> {item.comandos}
              </p>
            )}
            {item.explicacion && (
              <p style={{ fontSize: "0.88rem", color: "#c9d1d9", marginTop: "6px", lineHeight: "1.4" }}>
                {item.explicacion}
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function App() {
  const [sprintActivo, setSprintActivo] = React.useState("sprint3");

  return (
    <div>
      <Navbar sprintActivo={sprintActivo} setSprintActivo={setSprintActivo} />

      <main className="contenedor">
        {sprintActivo === "sprint0" && (
          <div>
            <h2 className="titulo-seccion">Sprint 0: Planeación y Ficha de Versión</h2>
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
            <h2 className="titulo-seccion">Sprint 1: Arquitectura de Máquinas Virtuales</h2>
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

            <GaleriaCapturas titulo="Evidencias Fotográficas (14 Capturas)" lista={evidenciasSprint1} />
          </div>
        )}

        {sprintActivo === "sprint2" && (
          <div>
            <h2 className="titulo-seccion">Sprint 2: Administración, Seguridad, Automatización y Contenedores</h2>

            <div className="grid-vms">
              <TarjetaVM
                nombre="g05-grafica"
                so="Zorin OS 18.1 Core"
                recursos="Cliente SSH (llave pública) · Lanzador .desktop · Auditoría gráfica"
                particiones="Verificación de conectividad firewalld (curl :8080), automatización gráfica y código de sprint"
                red="NAT (10.0.2.15) + Host-Only (192.168.56.101)"
                snapshot="fin-sprint2"
              />
              <TarjetaVM
                nombre="g05-consola"
                so="Fedora Server 45"
                recursos="Usuarios/SGID · sudo/wheel · firewalld · SSH · Bash CLI · Procesos · Docker"
                particiones="Directorio colaborativo /srv/proyecto (2770) y almacenamiento de contenedores en /var/lib/docker"
                red="NAT (10.0.2.15) + Host-Only (192.168.56.102)"
                snapshot="fin-sprint2"
              />
            </div>

            <div className="grid-vms" style={{ marginTop: "20px" }}>
              <TarjetaEnlace
                titulo="Código de Sprint 2"
                descripcion="Token asignado de verificación (YN05-UQAR) presente en el repo y en el home de ambas VMs."
                textoBoton="Ver codigo_sprint2.txt"
                url="codigo_sprint2.txt"
              />
              <TarjetaEnlace
                titulo="Scripts en el Repositorio"
                descripcion="Código fuente de auditor_cli.sh (consola) y script_grafico.sh (lanzador .desktop)."
                textoBoton="Ver carpeta scripts/"
                url="https://github.com/BrLOPEZ97/so-proyecto-g05/tree/main/scripts"
              />
              <TarjetaEnlace
                titulo="Video de Sustentación Sprint 2"
                descripcion="Demostración continua con cámara, código en VMs, scripts y evidencias."
                textoBoton="Ver video en YouTube"
                url="https://youtu.be/KZY2vsUm9Bw"
              />
            </div>

            <GaleriaCapturas titulo="Evidencias Fotográficas Sprint 2 (13 Capturas)" lista={evidenciasSprint2} />
          </div>
        )}

        {sprintActivo === "sprint3" && (
          <div>
            <h2 className="titulo-seccion">Sprint 3: Docker, Docker Hub y Kubernetes (Cierre)</h2>

            <div className="grid-vms">
              <TarjetaVM
                nombre="g05-consola"
                so="Fedora Server 45"
                recursos="3 GB RAM · 2 CPUs · Docker Engine · Minikube (driver docker)"
                particiones="Imagen personalizada ubuntu:26.04, contenedores interactivos y clúster Kubernetes con 4 réplicas"
                red="NAT (10.0.2.15) + Host-Only (192.168.56.102)"
                snapshot="fin-sprint3"
              />
              <TarjetaVM
                nombre="g05-grafica"
                so="Zorin OS 18.1 Core"
                recursos="Verificación de código de sprint YN05-CCTC"
                particiones="Validación del código de entrega en el entorno gráfico"
                red="NAT (10.0.2.15) + Host-Only (192.168.56.101)"
                snapshot="fin-sprint3"
              />
            </div>

            <div className="grid-vms" style={{ marginTop: "20px" }}>
              <TarjetaEnlace
                titulo="Código de Sprint 3"
                descripcion="Token asignado de verificación (YN05-CCTC) presente en el repo y en el home de ambas VMs."
                textoBoton="Ver codigo_sprint3.txt"
                url="codigo_sprint3.txt"
              />
              <TarjetaEnlace
                titulo="Dockerfile"
                descripcion="Definición comentada de la imagen personalizada basada en ubuntu:26.04 con usuario g05user."
                textoBoton="Ver Dockerfile"
                url="https://github.com/BrLOPEZ97/so-proyecto-g05/blob/main/Dockerfile"
              />
              <TarjetaEnlace
                titulo="Deployment YAML"
                descripcion="Manifiesto Kubernetes con 2 réplicas iniciales y command: [\"sleep\", \"infinity\"]."
                textoBoton="Ver deployment-g05.yaml"
                url="https://github.com/BrLOPEZ97/so-proyecto-g05/blob/main/deployment-g05.yaml"
              />
              <TarjetaEnlace
                titulo="Imagen en Docker Hub"
                descripcion="Repositorio público brayanlopez11/g05-ubuntu:1.0 con README documentado."
                textoBoton="Abrir Docker Hub ↗"
                url="https://hub.docker.com/r/brayanlopez11/g05-ubuntu"
              />
              <TarjetaEnlace
                titulo="Video de Sustentación Sprint 3"
                descripcion="Demostración continua de máximo 5 minutos con cámara, códigos en ambas VMs y evidencias."
                textoBoton="Ver video en YouTube"
                url="PEGA_AQUI_TU_LINK_DE_YOUTUBE_SPRINT3"
              />
            </div>

            <section className="bento-card" style={{ marginTop: "24px" }}>
              <h3 style={{ marginBottom: "8px" }}>¿Quién recrea el pod eliminado en Kubernetes?</h3>
              <p style={{ color: "#c9d1d9", lineHeight: "1.5" }}>
                El encargado de recrear el pod es el <strong>controlador del Deployment (a través de su ReplicaSet)</strong> en el plano de control de Kubernetes. El ReplicaSet monitorea constantemente el estado actual del clúster y lo compara con el estado deseado (4 réplicas). Al detectar que uno de los pods fue eliminado y solo quedan 3, solicita automáticamente la creación de un nuevo pod para mantener siempre las 4 réplicas en ejecución.
              </p>
            </section>

            <GaleriaCapturas titulo="Evidencias Fotográficas Sprint 3 (19 Capturas)" lista={evidenciasSprint3} />
          </div>
        )}
      </main>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
