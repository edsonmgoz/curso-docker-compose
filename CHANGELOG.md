# Changelog

Todos los cambios relevantes del sitio se registran en este archivo.

El formato sigue [Keep a Changelog 1.1.0](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto
usa [versionado semántico](https://semver.org/lang/es/).

## [Unreleased]

### Added

- Sitio con Astro Starlight 0.42.10, en español, con búsqueda, modo claro y oscuro, y despliegue en
  GitHub Pages mediante GitHub Actions.
- Portada con ilustración del proyecto del curso y ruta de las diez sesiones.
- Guía de instalación para Windows con WSL 2, macOS y Linux, con pestañas sincronizadas por sistema
  operativo.
- Verificación del entorno, con inicio de sesión en Docker Hub y descarga previa de imágenes.
- Calendario, páginas de las diez sesiones con su temario, proyecto y comunidad.
- Paleta propia para tarjetas, avisos y etiquetas, imagen Open Graph y página 404.
- Animaciones sutiles solo con CSS, desactivadas si el sistema pide reducir movimiento: transición
  entre páginas, entrada única de la ilustración de la portada, aparición de la ruta de sesiones al
  hacer scroll y hover en las tarjetas enlazadas.
- Material de la sesión 1: conceptos clave, comandos, práctica guiada con alternativa en Killercoda,
  errores frecuentes, recomendaciones, reto opcional y documentación oficial.
- Material de la sesión 2: del primer Dockerfile al multi-stage final de `catalog-api`, cache de
  build, `.dockerignore`, revisión con `docker build --check`, apagado ordenado y publicación en
  Docker Hub, con errores frecuentes, recomendaciones, reto opcional y documentación oficial.
- Material de la sesión 3: datos efímeros y volúmenes anónimos, ejemplos de volumen, bind mount y
  tmpfs, PostgreSQL 18.7 con volumen nombrado, red propia con resolución de nombres, `catalog-api`
  0.2.0 conectada sin publicar la base, y respaldo y restauración del volumen, con errores
  frecuentes, recomendaciones, reto opcional con `pg_dump` y documentación oficial.
- Material de la sesión 4: de los comandos sueltos de la sesión 3 a un `compose.yaml`, primer
  servicio con `up`, `ps`, `logs`, `exec` y `down`, `catalog-api` con PostgreSQL en un solo archivo,
  variables y archivo `.env` con valores por defecto y variables obligatorias, y diagnóstico con
  Compose, con errores frecuentes, recomendaciones, reto opcional y documentación oficial.
- Material de la sesión 5: `catalog-api` 0.3.0 con Actuator, arranque prematuro simulado y resuelto
  con healthchecks y `depends_on`, límites de CPU y memoria con prueba de carga y `OOMKilled`,
  archivo de sobreescritura, perfiles con respaldo por `pg_dump` y Adminer, Compose Watch sin JDK
  en el equipo, configuración de producción con `-f` y división del proyecto con `include`, con
  errores frecuentes, recomendaciones, reto opcional y documentación oficial.
- Material de la sesión 6: punto de partida medido, BuildKit frente al builder tradicional,
  `docker buildx`, etapa de pruebas con `--target test`, cache mount de Gradle, jar de Spring Boot
  en capas, memoria y recolector de la JVM según los límites del contenedor, y comparación de
  imágenes base (Ubuntu, Alpine y distroless) con sus implicaciones en el healthcheck, con un JRE a
  medida con `jlink` como bonus, errores frecuentes, recomendaciones, reto opcional y documentación
  oficial.
- Decoración navideña sutil en todas las páginas (`src/temporada/`): nieve continua al navegar,
  gorro navideño sobre el logo y guirnalda de luces bajo la cabecera. Deja de mostrarse el 7 de
  enero de 2027; si el sistema pide reducir movimiento, no hay nieve y las luces quedan fijas.

### Changed

- Calendario reprogramado según la coordinación: sesiones 1 a 6 del 8 al 19 de diciembre de 2026,
  receso académico de fin de año y sesiones 7 a 10 del 7 al 14 de enero de 2027, con los mismos
  horarios por día (martes y jueves de 19:00 a 22:00, sábado de 09:00 a 12:00). El calendario
  muestra el receso entre las sesiones 6 y 7.
- PostgreSQL 18.7 en la descarga previa, en la página del proyecto y en la ilustración de la
  portada.
- La invitación de Discord se comparte en la primera clase, no por correo.
- Guía de instalación: alternativa Git Bash en Windows, requisito del servicio `LanmanServer`,
  Docker Desktop para Arm en acceso anticipado y Ubuntu 26.10 entre las versiones admitidas.
- Verificación del entorno: descarga previa de `alpine:3.24` y `nginx:1.30-alpine`.
- Sesión 1: práctica de tag frente a digest (digest del índice y por plataforma, ejecución fijada
  por digest), `docker exec` con `/etc/os-release`, acceso a puertos en Killercoda con Traffic /
  Ports y consideraciones de producción sobre el uso de digests.
