# Imagen base asignada para el Grupo 05
FROM ubuntu:26.04

# Actualizar la lista de paquetes e instalar git, curl, editor (nano) y compilador (gcc)
RUN apt-get update && apt-get install -y \
    git \
    curl \
    nano \
    gcc \
    && rm -rf /var/lib/apt/lists/*

# Crear un usuario sin permisos de administrador (g05user) y su directorio personal
RUN useradd -m -s /bin/bash g05user

# Cambiar al usuario sin privilegios de administrador
USER g05user

# Establecer el directorio de trabajo del usuario
WORKDIR /home/g05user

# Comando por defecto al iniciar el contenedor
CMD ["/bin/bash"]