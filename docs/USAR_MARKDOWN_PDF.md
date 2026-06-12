# Usar Markdown y exportar a PDF

Esta guía explica cómo escribir documentación en Markdown y generar un PDF a partir de ese archivo.

## 1. ¿Qué es Markdown?

Markdown es un formato de texto ligero que permite escribir documentos legibles y convertirlos fácilmente a HTML, PDF u otros formatos.

- Archivo con extensión `.md`
- Sintaxis simple: encabezados, listas, tablas, enlaces e imágenes
- Ideal para documentación técnica y guías internas

## 2. Estructura básica de un archivo Markdown

```markdown
# Título principal

## Sección

Texto descriptivo.

- Punto 1
- Punto 2

### Sub-sección

1. Paso uno
2. Paso dos

**Negrita** y *cursiva*.
```

## 3. Guardar el archivo

1. Crea el archivo en la carpeta `docs/` o donde necesites conservar la documentación.
2. Usa un nombre claro y descriptivo, por ejemplo:
   - `USAR_MARKDOWN_PDF.md`
   - `DOCUMENTACION_TECNICA.md`

## 4. Ver el Markdown localmente

En Visual Studio Code:

1. Abre el archivo `.md`.
2. Presiona `Ctrl+Shift+V` para ver la vista previa.
3. Presiona `Ctrl+K V` para abrir la vista previa junto al editor.

## 5. Convertir Markdown a PDF

### Opción 1: Extensión de VS Code

1. Instala una extensión como `Markdown PDF` o `Markdown All in One`.
2. Abre el archivo `.md`.
3. Ejecuta el comando de la extensión: `Markdown PDF: Export (pdf)` o similar.
4. Guarda el PDF en la carpeta deseada.

### Opción 2: Usar `pandoc` (recomendado para control avanzado)

1. Instala Pandoc desde https://pandoc.org/installing.html.
2. (Opcional) Instala `wkhtmltopdf` si quieres mejor control del estilo.
3. Ejecuta desde PowerShell o CMD:

```powershell
pandoc docs\USAR_MARKDOWN_PDF.md -o docs\USAR_MARKDOWN_PDF.pdf
```

4. Si quieres usar una hoja de estilo CSS personalizada:

```powershell
pandoc docs\USAR_MARKDOWN_PDF.md -o docs\USAR_MARKDOWN_PDF.pdf --css styles\pdf-style.css
```

### Opción 3: Usar `markdown-pdf` de npm

1. Instala la herramienta globalmente:

```powershell
npm install -g markdown-pdf
```

2. Convierte el archivo:

```powershell
markdown-pdf docs\USAR_MARKDOWN_PDF.md -o docs\USAR_MARKDOWN_PDF.pdf
```

### Opción 4: Imprimir desde el navegador o desde la vista previa de VS Code

1. Abre la vista previa del archivo Markdown.
2. Haz clic en `Imprimir` o usa `Ctrl+P`.
3. Elige `Guardar como PDF`.
4. Ajusta márgenes y orientaciones según necesites.

## 6. Recomendaciones para el PDF

- Usa títulos claros (`#`, `##`, `###`).
- Mantén el contenido bien estructurado.
- Evita rutas de imagen absolutas; usa rutas relativas válidas.
- Verifica que los enlaces funcionen antes de exportar.
- Si el PDF será distribuido, revisa ortografía y formato.

## 7. Ejemplo rápido

```powershell
pandoc docs\USAR_MARKDOWN_PDF.md -o docs\USAR_MARKDOWN_PDF.pdf
```

## 8. Buenas prácticas

- Guarda siempre el Markdown junto al proyecto.
- Versiona el `.md` en Git, no el PDF generado.
- Regenera el PDF después de cada cambio significativo.
- Utiliza títulos y subtítulos para facilitar la navegación.

## 9. Uso en este proyecto

- Coloca el archivo dentro de `docs/`.
- Utiliza este documento como plantilla para futuras guías.
- Comparte el PDF generado con el equipo cuando necesites enviar documentación oficial.
