# Pliego · Cotizador comercial

Aplicación estática en español con HTML, CSS y JavaScript puro. Permite editar el cliente, folio, fecha, conceptos, descuento e IVA. Los cambios se pierden al recargar. Para conservar una copia, pulsa **Imprimir o guardar PDF** y selecciona **Guardar como PDF** en el navegador.

## Ejecutar en local

Abre `index.html` en un navegador moderno o ejecuta desde la carpeta del proyecto con Python 3 instalado

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Visita http://127.0.0.1:8000/ y detén el servidor con Ctrl+C. No hay dependencias ni paso de compilación.

## Probar el ejemplo

1. Comprueba que los tres conceptos suman $15,000.00 MXN. Con IVA del 16 % el total es $17,400.00.
2. Introduce un descuento del 10 %. El total debe cambiar a $15,660.00 porque el IVA se aplica después del descuento.
3. Agrega y elimina un concepto. Usa **Restaurar ejemplo** para volver a los valores iniciales.

Edita `iniciar()` en `app.js` para cambiar los conceptos de prueba y `index.html` para los demás valores iniciales. La moneda y el IVA son ilustrativos.

## Publicar en GitHub Pages

1. Crea un repositorio vacío en GitHub con Pages disponible. Desde la raíz local, sustituye USUARIO y REPOSITORIO y ejecuta

   ```sh
   git add AGENTS.md README.md index.html estilos.css app.js netlify.toml
   git commit -m "Inicializa el cotizador comercial"
   git remote add origin https://github.com/USUARIO/REPOSITORIO.git
   git push -u origin main
   ```

2. En GitHub, abre **Settings → Pages**. En **Build and deployment**, elige **Deploy from a branch**, selecciona **main** y **/(root)** y pulsa **Save**.
3. Cuando termine el despliegue, abre el enlace indicado en Pages y repite la prueba del ejemplo. Los siguientes envíos a main actualizan el sitio.

Para otro alojamiento estático, sube juntos `index.html`, `estilos.css` y `app.js` al directorio público. Evita incluir datos reales de clientes en los archivos publicados.

## Publicar en Netlify

Sube el proyecto con `netlify.toml` en la raíz del repositorio. En Netlify, importa el repositorio y selecciona la rama `main`.

- **Base directory** — deja el campo vacío.
- **Build command** — deja el campo vacío.
- **Publish directory** — escribe `.` (un punto).

Inicia el despliegue. Netlify sirve directamente el `index.html` de la raíz.
