# Errores y aclaraciones del bloque

## Array completo vs elemento individual
`ofertas` es el array; `oferta` es un objeto individual recibido por la función de `filter` o `map`.

## Filter vs map
`filter(oferta => oferta.remoto)` conserva objetos completos; `map(oferta => oferta.titulo)` transforma cada objeto en su título.

## Encadenamiento
El orden de los métodos importa. Tras transformar objetos en strings ya no se puede consultar `.remoto` en esos strings.

## Código que no se ejecuta
Verificar que el array está declarado y que la sintaxis de la flecha es `=>`, no el texto HTML `=&gt;`.

## Aprendizaje pendiente
Reforzar la diferencia entre la respuesta HTTP de `fetch()` y los datos convertidos con `response.json()`.
