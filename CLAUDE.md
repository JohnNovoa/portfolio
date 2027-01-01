# Portafolio web de John Novoa

Sitio estático del portafolio de John Novoa, Mechanical Engineer en Colombia. Sirve para postularse a cargos de diseño mecánico, sobre todo remotos con empresas extranjeras. El público son reclutadores e ingenieros que lo revisan en pocos minutos, muchas veces desde el celular.

- Repositorio: https://github.com/JohnNovoa/portfolio (público)
- Web: https://johnnovoa.github.io/portfolio/ (GitHub Pages, rama `main`, carpeta raíz)
- Fuente original: el portafolio de Notion de John (export en `../Notion_Portfolio/`). Desde el 23 nov 2026 el sitio es independiente de Notion: no hay que mantenerlos iguales y el sitio ya no se genera desde el export.
- Idioma del sitio: inglés. Con John se habla en español.

## Estructura

```
index.html              Portada: hero, Selected work (5 destacados), More projects, About, contacto
projects/<slug>.html    Un caso de estudio por proyecto
assets/css/site.css     Todo el diseño
assets/js/site.js       Lightbox de imágenes y botón "Copy email"
assets/fonts/           Archivo variable (licencia OFL)
assets/img/             Imágenes WebP
assets/video/           Videos MP4 sin sonido, con portada WebP en assets/img/
assets/favicon.svg
assets/John-Novoa-CV.pdf  CV que descargan los botones "Download CV"
tools/add_image.py      Convierte una imagen original en los WebP del sitio
404.html, .nojekyll
README.md               Solo título, una línea de descripción y el enlace al sitio (decisión de John). No volver a llenarlo.
```

Sin frameworks, sin npm, sin paso de compilación para el visitante. Rutas relativas en todo el sitio, salvo `404.html`, que usa rutas absolutas `/portfolio/...` porque GitHub Pages la sirve desde cualquier URL.

## Cómo se actualiza

El HTML es la fuente: los cambios de texto se hacen directamente en `index.html` y `projects/*.html`. Si un dato se repite (por ejemplo, el nombre o el resumen de un proyecto aparece en la portada y en su página), cambiarlo en todos los sitios.

CV: para actualizarlo, John deja el PDF nuevo y se reemplaza `assets/John-Novoa-CV.pdf` con el mismo nombre (los botones no cambian). Leer el PDF antes de subirlo y comparar las cifras con el sitio (por ejemplo, prototipos y unidades de cada proyecto). Los botones "Download CV" están en el hero de la portada y en el bloque de contacto de la portada y de las 11 páginas de proyecto.

Revisión en móvil: la ventana de Chrome no baja a 390 px. Para probar, servir el sitio con `.venv/Scripts/python -m http.server` y abrir una página del scratchpad que cargue el sitio en un `<iframe>` de 390 px de ancho. También sirve Chrome en modo headless, con estos cuidados:
- Usar un servidor y un `--user-data-dir` por cada ventana de Chrome en paralelo. Si comparten servidor, algunas no responden.
- Las imágenes con `loading="lazy"` pueden salir en blanco en la captura aunque carguen bien. Comprobar `naturalWidth` antes de darlas por rotas.
- El hero usa `100svh`: en una ventana muy alta se estira. No es un error del sitio.

Imágenes nuevas:
1. Originales de John en `../R-Dog/`, `../R_2A/`, `../R-Kiwi_Pizza/`, `../Other/`, `../sin_marcas/` y `../Automation_Tools/images/`. Nunca subir originales al repo.
2. Antes de convertir, revisar la imagen con las reglas de contenido: recortar personas, pixelar QR y números de robot. Las ediciones se hacen en una copia en el scratchpad.
3. Desde la raíz del repo: `.venv/Scripts/python tools/add_image.py ORIGEN nombre-descriptivo`. Escribe `assets/img/nombre.webp` (hasta 1600 px) y `nombre-sm.webp` (hasta 760 px) e imprime los `width`/`height` para el `<img>`. Avisa si el original mide menos de 1200 px.
4. Actualizar todas las referencias (portada, página del proyecto, `og:image`) y borrar con `git rm` el WebP viejo si ya no se usa.
5. Revisar en el navegador en escritorio y en móvil (390 px de ancho).

El entorno virtual `.venv/` vive en la raíz del repo (ignorado por git) y tiene Pillow con soporte AVIF. Si no existe: `python -m venv .venv` y `.venv/Scripts/python -m pip install -r tools/requirements.txt`.

El generador antiguo desde Notion (`tools/build_site.py`) se retiró el 23 nov 2026. Sigue en el historial de git (commit `1ed29d8`) por si hiciera falta. No volver a usarlo: borraría los cambios hechos a mano.

## Diseño

- Paleta: azul marino `#0E1B2E` (hero, encabezados de proyecto, nav), tinta `#14243B`, gris claro `#F2F4F6`, blanco, amarillo de seguridad `#FFC72C` como único acento.
- Tipografía: Archivo variable en todo el sitio. El ancho (`font-stretch`) da el carácter: nombres y títulos expandidos (110 a 125 %).
- Fondo del hero con cuadrícula fina tipo papel de dibujo.
- Imágenes de render sobre placas blancas con `object-fit: contain`. Fotos reales con `cover` (clase `cover` en el contenedor). Capturas de programas con la clase `screens` (ancho completo, sin relleno), recortando antes la barra de Windows y los bordes.
- Una sola animación de entrada en el hero. Respeta `prefers-reduced-motion`. Hover discreto en tarjetas.
- Responsive: cortes en 1000 px y 680 px. Probar siempre a 1440, 1024, 768 y 390 px.
- Accesibilidad: foco visible, textos alternativos (los pies de foto), contraste AA, enlace "Skip to content". El aviso "Email copied" se anuncia a lectores de pantalla.
- El diseño actual es el definitivo (decisión de John, 23 nov 2026). Se probaron y descartaron otras fuentes (ISOCPEUR, osifont) y dos rediseños completos (estilo plano técnico con rótulo y estilo taller con foto grande). No proponer rediseños ni cambios de fuente salvo que John lo pida.
- Skills útiles instaladas en `~/.claude/skills`: `web-design-guidelines` (auditoría de HTML/CSS, se pasó el 23 nov 2026 y se corrigió todo salvo las mayúsculas de títulos) y `frontend-design`. Para texto nuevo en inglés, la skill `humanizer`.

## Reglas de contenido (obligatorias)

Vienen de los acuerdos con John para el portafolio. No se rompen aunque la imagen o el texto vengan de Notion o de los originales de John.

- Proyectos en términos generales: tipo de producto, rol de John, procesos y resultado. Sin nombres internos de proyectos (R-Dog, R2-A, R-Kiwi, R-Top).
- Materiales generales permitidos (aluminum, PETG). Sin dimensiones ni valores de especificación.
- Sin nombres de proveedores, clientes ni marcas de componentes. Se mantienen las marcas de los empleadores que aparecen en los robots o en los planos.
- Fotos sin personas, pantallas ni marcas no públicas. QR y números de robot pixelados.
- Toda imagen lleva pie de foto corto en inglés.
- Sin teléfono en las páginas del sitio. Contacto: email (johnenovoap@gmail.com), LinkedIn y el CV en PDF. Única excepción: el CV en PDF lleva el teléfono, por decisión de John (23 nov 2026).
- No mencionar ningún emprendimiento propio de John.
- No inventar experiencia, cifras, herramientas, certificaciones ni fechas. Si falta un dato, preguntar a John.
- Nada en el sitio que anuncie búsqueda de empleo ("open to work", "available for hire").

## Reglas de escritura (texto nuevo en inglés)

- Frases claras y cortas, voz activa, verbos concretos (designed, built, tested, cut).
- Sin guiones largos (em dash) ni guiones medios (en dash). Sin punto y coma. Rangos de años con guion normal: `2024-2025`.
- Sin metáforas, frases inspiracionales ni adjetivos de relleno sobre John.
- Palabras prohibidas: passionate, results-driven, dynamic, self-starter, synergy, leverage, spearheaded, cutting-edge, innovative, robust, seamless, delve, utilize, harness, unlock, game-changer, proven track record, team player, Furthermore, Moreover.
- Revisar todo texto nuevo con la skill humanizer si está disponible.

## Publicación y git

- Nunca hacer `git push`, cambiar la configuración de GitHub Pages ni publicar nada sin un "sí" explícito de John para esa acción concreta.
- Commits pequeños, con mensaje en inglés que diga qué cambió.
- No subir el export de Notion ni imágenes originales sin procesar al repo. Solo los WebP que genera `tools/add_image.py`.
- `.gitignore` excluye `.venv/`, cachés de Python y archivos del sistema.

## Estado al 23 nov 2026

- Sitio publicado en https://johnnovoa.github.io/portfolio/ (GitHub Pages desde `main`, carpeta raíz). John lo revisó en el celular y lo aprobó.
- Hechos el 23 nov 2026: sitio independiente de Notion, foto nueva y nítida del Quadruped (números de robot pixelados, la mano que toca el robot se dejó), About más corto, inglés como "B2, upper intermediate", resultados del Quadruped y del Mobile Humanoid reescritos, y correcciones de la auditoría web.
- También el 23 nov 2026 (todo publicado, último commit `b11a9be`): CV en PDF con botones "Download CV", títulos de sección en sentence case ("Process & tools", "Impact & results"), README reducido a una descripción corta y pie de foto del collage de "Additional Engineering Projects" cambiado a "Collage of CAD projects".
- Cifras confirmadas por John: Quadruped, 2 prototipos (el sitio y el CV coinciden). Mobile Humanoid, 2 unidades.
- Mayúsculas: títulos de sección en sentence case. Los nombres de proyecto (h1 de cada página y títulos de subproyectos) siguen en Title Case porque son nombres.
- Contexto de los proyectos de robots (de John): todos fueron prototipos de pocas unidades, cada uno desarrollado en un mes de trabajo. El trabajo era convertir un concepto en algo real que cumpliera los requisitos estéticos y funcionales, con soportes, ensamble, materiales y procesos elegidos para que se pudiera fabricar y ensamblar. No era optimizar sino encontrar una solución eficaz. No hablar de moldes ni de SLA en los resultados.

## Estado al 31 dic 2026

Todo lo de esta lista está publicado (último commit de contenido: `37d3cf3`).

- Destacados de la portada, en el orden que decidió John: Mobile Humanoid, SOLIDWORKS Automation Tools, Quadruped, Dual-Arm, Pizza Carrier. Los enlaces Previous/Next siguen el mismo orden. Se quitó "Most recent first" porque ya no se cumple.
- Inicio: descripción nueva (productos físicos, procesos, CAM y FEA) y cuatro imágenes: Mobile Humanoid físico (la más grande), Dual-Arm, análisis del chest frame y molde de inyección.
- SOLIDWORKS Automation Tools: página completa con capturas y enlace al repo público de cada herramienta. Orden: Exporter, BOM, Property Manager. Resultado confirmado por John: menos tareas repetitivas, de horas a minutos según el tamaño del proyecto. Se menciona Claude. Sin el instalador (SolidWorks Standards Setup), por decisión de John. Material y guía en `../Automation_Tools/`.
- Videos de las tres herramientas (uno por sección, `assets/video/`), publicados el 31 dic 2026 con el "sí" de John. Cómo rehacerlos: `../Automation_Tools/GUIDE.md`, "Videos".
- CV en PDF actualizado. Robot.com figura como "2026" en el sitio (decisión de John). El CV dice "Jan 2026 - Nov 2026". Encabezado del sitio y del CV: "Mechanical Engineer", sin "Senior" (decisión de John). Los cargos de Robot.com e Idascol sí llevan "Senior".
- Celular: corregido el espacio vertical de los encabezados de proyecto, el contenido y el pie. Causa: `.wrap` ponía a cero el relleno superior e inferior. En el corte de 680 px, `.wrap` solo debe cambiar el relleno lateral.
- Pie de página: "Updated January 2027" en las 12 páginas. Actualizarlo cuando cambie el contenido.

## Pendientes para la próxima sesión

1. Render más grande del Humanoid Robot Dual-Arm Redesign (cuarto destacado): el original mide 433x738 px y se ve suave en pantallas de alta resolución. John eligió dejar la imagen actual por ahora. El render de Gemini en `../R_2A/` NO se usa: cambia detalles del diseño respecto al CAD real.
2. Opcional, John dijo "por ahora no": dominio propio en lugar de github.io.