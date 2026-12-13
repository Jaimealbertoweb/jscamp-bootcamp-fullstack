# Cómo empezar en VS Code y GitHub

## 1. Preparar carpeta
Descomprime el ZIP y abre la carpeta `jscamp-fullstack-journey` en **Visual Studio Code** con **File > Open Folder**.

## 2. Preservar el informe histórico
Abre `00-documentacion/status-inicial.md` y pega allí **íntegra y literalmente** la respuesta anterior «Estado completo de tu formación JSCamp». El archivo contiene una nota de reserva porque no se ha generado una copia textual del informe.

## 3. Revisar el código
Abre `03-javascript/10-json-apis/ejemplos.js`. Si tienes Node.js instalado, ejecuta desde la terminal del proyecto:

```bash
node 03-javascript/10-json-apis/ejemplos.js
```

Resultado esperado: `[ 'Frontend', 'Full Stack' ]` (el formato visual depende de la consola).

## 4. Publicar con VS Code
- Abre **Source Control**.
- Selecciona **Initialize Repository** si todavía no está inicializado.
- Revisa cambios y haz **Stage Changes**.
- Escribe `docs: iniciar repositorio de aprendizaje JSCamp` y haz **Commit**.
- Usa **Publish to GitHub**; elige `jscamp-fullstack-journey` y visibilidad pública si quieres portfolio.
- En siguientes sesiones usa **Sync Changes** o **Push** tras hacer commit.

**Alternativa:** crea primero el repositorio vacío en GitHub y enlázalo mediante Git. Evita inicializar dos repositorios con historiales distintos sin necesidad.

## 5. Cierre de cada bloque
Al decir «finalizar», recibirás notas, ejemplos, progreso y mensaje de commit. Revisa y guarda los archivos; luego haz commit y push.

## Seguridad
Nunca subas `.env`, tokens de APIs, contraseñas ni datos de otras personas. El `.gitignore` incluido excluye patrones habituales, pero debes revisar los cambios antes de publicarlos.
