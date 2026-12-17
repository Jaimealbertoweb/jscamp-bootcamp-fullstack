# Metodología de aprendizaje

## Objetivo y principios

Recorrer JSCamp con **comprensión transferible**, no solo completar vídeos. El alumno debe ser capaz de explicar decisiones, escribir código nuevo, detectar errores, probar y mantener soluciones.

- **Ritmo:** un ejercicio cada vez; primero intentar razonar y predecir la salida.
- **Apoyo con IA:** pedir pistas conceptuales graduales; no mostrar la solución completa antes del intento propio salvo petición explícita. Usar la IA para revisar, cuestionar y comparar, nunca como autoridad incuestionable.
- **Práctica variada:** lectura, predicción, escritura desde cero, depuración, refactorización, decisiones técnicas y revisión crítica de código generado por IA.
- **Evitar:** esqueletos con huecos que sugieran la respuesta, repetición mecánica, copiar y pegar sin comprender y documentar cada pregunta del chat.
- **Seguridad:** no publicar tokens, credenciales, datos personales ni archivos .env; usar .env.example sin valores reales. Revisar dependencias y código sugeridos por IA.

## Tipos de material y trazabilidad

- **[OFICIAL JSCamp]** clases, proyectos, retos y exámenes que aparecen en la web. Incluir título y enlace verificable.
- **[REFUERZO PROPIO]** ejercicios, variaciones, retos, tests y proyectos adicionales diseñados para consolidar conocimientos. No atribuirlos a JSCamp.
- **[NOTAS PROPIAS]** explicaciones personales, errores, hipótesis y aprendizajes. No transcribir íntegramente material ajeno.
- El [índice curricular](indice-lecciones.md) registra el temario; **PROGRESO.md** registra los estados y evidencias.

## Criterios para considerar una lección consolidada

1. **Explicar:** describir con palabras propias qué resuelve el concepto, cuándo usarlo y sus límites.
2. **Aplicar:** resolver un ejercicio **nuevo** sin solución guiada ni ayuda sustancial, pudiendo consultar documentación técnica normal.
3. **Depurar:** localizar y corregir un fallo pertinente, explicando la causa y cómo evitarlo.
4. **Verificar:** ejecutar el ejemplo o las pruebas relevantes y guardar evidencia reproducible (ruta a código, test o evaluación).
5. **Transferir:** cuando sea apropiado, utilizar el concepto en una situación distinta a la del ejemplo visto.

**La marca ✅ se usa cuando hay evidencia suficiente de comprensión y autonomía.** Si solo se ha estudiado o requiere pistas, usar 🟡; si no se ha abordado, ⬜. Las marcas históricas del registro anterior se conservan hasta reevaluarlas; no se interpretan automáticamente como verificadas con el nuevo criterio.

## Autonomía y registro de ayuda

Registrar el tipo de resolución junto a la evaluación cuando sea útil:
- **A — Autónoma:** solución propia con documentación de consulta, sin pistas sobre la solución.
- **P — Con pistas:** se necesitaron pistas graduales para continuar.
- **S — Tras solución:** se revisó una solución completa antes de resolver; requiere repetir otro ejercicio.
- **NE — No evaluada:** sin evidencia suficiente para clasificar.

No equivale a una nota numérica. Conservar también los errores conceptuales y las decisiones técnicas importantes.

## Evaluaciones

**Tras cada lección:** una comprobación corta de explicación + aplicación + depuración, adaptada a la dificultad y con evidencia mínima.

**Cada sábado (45 minutos):**
1. 10 min: explicar conceptos sin mirar apuntes.
2. 25 min: resolver uno o varios problemas inéditos, preferiblemente integradores.
3. 10 min: analizar fallos, formular correcciones y decidir qué repasar.

Tras finalizar la formación: **dos evaluaciones mensuales de 60 minutos**, alternando problemas nuevos y repasos espaciados. No forzar ejercicios inéditos para conceptos que aún no se han estudiado. Los resultados se registran en [evaluaciones](../evaluaciones/README.md).

## Flujo por bloque y publicación

1. Indicar la lección oficial (con enlace) o el refuerzo propio que empieza, objetivo y conocimientos previos.
2. Trabajar una tarea cada vez: intento propio → pistas si hacen falta → prueba y explicación.
3. Antes de cerrar, verificar que el código ejecuta, los nombres son claros y no hay credenciales ni datos sensibles.
4. Al decir **«finalizar»**, preparar solo los apuntes relevantes, ejemplos/ejercicios útiles, enlaces de evidencia y una propuesta de actualización del progreso.
5. Revisar el diff en VS Code; no sobrescribir trabajo ni marcar ✅ sin justificación.
6. Ejecutar validaciones disponibles y proponer un commit descriptivo; realizar commit y push tras la revisión correspondiente.
7. Actualizar **PROGRESO.md** con el estado y próximo paso; registrar fecha, tipo de ayuda y resultado si hubo evaluación.

Plantilla sugerida: [plantilla de lección](plantilla-leccion.md). El objetivo es que cada archivo tenga valor como material de consulta y evidencia de aprendizaje, no generar burocracia.
