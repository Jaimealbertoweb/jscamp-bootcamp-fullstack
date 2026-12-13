// Ejemplo representativo del repaso: filtrar y transformar ofertas.
// Ejecutar con Node.js: node 03-javascript/10-json-apis/ejemplos.js

const ofertas = [
  { titulo: "Frontend", remoto: true },
  { titulo: "Backend", remoto: false },
  { titulo: "Full Stack", remoto: true }
];

const titulosRemotos = ofertas
  .filter(oferta => oferta.remoto)
  .map(oferta => oferta.titulo);

console.log(titulosRemotos);
