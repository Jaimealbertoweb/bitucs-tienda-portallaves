# Guía de trabajo de BITUCS

La persona propietaria construye la web en Visual Studio y decide el alcance de cada iteración. El agente acompaña el diseño, aclara dudas y revisa cambios. Cuando se le pida implementar una tarea concreta, se limita a esa tarea. El prototipo previo sirve como referencia visual y funcional.

## Empezar una funcionalidad

1. Leer `constitution.md` y la especificación de la funcionalidad si ya existe.
2. Redactar la historia en términos de una acción del cliente o del taller. Añadir criterios observables, casos límite y decisiones pendientes.
3. Revisar la especificación con la persona propietaria. Registrar sus decisiones antes de elegir una solución técnica.
4. Derivar un plan breve y tareas pequeñas. Asociar cada tarea con el criterio que permite verificarla.
5. Implementar la tarea acordada en Visual Studio, comprobar el comportamiento y registrar juntos los cambios relacionados en Git. En el mensaje del commit, describir el resultado.
6. Si una prueba revela una duda de producto, volver a la especificación. Al cerrar la iteración, indicar qué criterios se han comprobado y cuáles siguen abiertos.

## Ejemplo para la primera especificación

Historia: como cliente, quiero elegir entre dos y tres fotos para ver cómo quedará mi portallaves.

Criterio FOTOS-01: dado un diseño con dos fotos cargadas en los extremos, cuando selecciono tres fotos, aparece una posición central disponible. Las dos imágenes exteriores conservan su posición y su recorte centrado de 6 × 7 cm.

La evidencia puede ser una prueba automatizada del cambio de estado y una comprobación visual en móvil. Utilizar imágenes de prueba. Registrar en Git únicamente los archivos del proyecto, sin fotos de clientes, credenciales ni datos de pedidos.
