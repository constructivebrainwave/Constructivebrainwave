# Guía rápida

## Publicar (solo la primera vez)
1. Crea una cuenta en github.com y un repositorio nuevo.
2. Descomprime el zip. En el repositorio: Add file > Upload files, arrastra TODO el contenido (incluida la carpeta assets) y pulsa Commit changes.
3. En dash.cloudflare.com: Workers & Pages > Create > Pages > conectar con Git, y elige el repositorio.
4. Framework preset: None. Build command: vacío. Output directory: / (raíz). Publica.
Los nombres de los botones de Cloudflare pueden variar.

## Antes de publicar
- En `sitio.js`, pon tu dirección de Patreon.
- Sube tus archivos a `assets` (ver LEEME.txt).

## Editar
Abre un archivo en GitHub, pulsa el lápiz, cambia y pulsa Commit changes. Se publica solo en unos minutos.
- Cambiar video o imagen: sube el archivo a `assets` con un nombre nuevo y cambia ese nombre en el `src`.
- Agregar un bloque: abre `tu-sitio/catalogo.html`, pulsa "Copiar código" y pega entre <main> y </main>, fuera de otros bloques.
- Borrar un bloque: borra desde su INICIO hasta su FIN.
- Página nueva: copia un .html, cámbiale el nombre y agrégalo al MENU en `sitio.js`.
