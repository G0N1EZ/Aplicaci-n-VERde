# Qué cambiar y dónde

Los textos de la app están en esta carpeta. Al editarlos hay que mantener las comillas, comas y llaves: si falta una, la app no compila.

## Listo (texto definitivo)

| Pantalla | Archivo | Estado |
|---|---|---|
| Nosotros | `nosotros.json` | Definitivo: lema, bajada, misión, visión, pilares VER, valores, tipo de organización, financiamiento y "Diseño con propósito". Sin aviso de borrador |
| Privacidad y seguridad | `privacidad.json` | Los 6 protocolos tienen texto. Lo que la app todavía no hace está escrito como compromiso ("En el piloto, ..."). Si la app cambia, revisar `comoFunciona` y los protocolos para que sigan siendo ciertos |

## Pendiente

| Pantalla | Archivo | Qué falta |
|---|---|---|
| Aliados | `aliados.json` | Son organizaciones reales, pero **ninguna ha sido contactada**: todas tienen estado `potencial`. Cuando el equipo contacte a una, cambiar su estado a `en_conversacion` o `confirmado`. Estados posibles: `ficticio`, `potencial`, `en_conversacion`, `confirmado` |
| Cápsulas | `biblioteca.json` | **Todo es falso.** Reemplazar por las cápsulas que grabe el grupo. Hoy solo acepta texto: falta agregar el reproductor de video |
| Detalle del reporte | `capsulas.json` | Textos educativos sin fuentes citadas: agregarlas. El campo `ods` (número y nombre) también se muestra en la biblioteca de Cápsulas, según la categoría |
| Mapa y panel | `reportes.json` | Reportes y apoyos ficticios. Las fechas son de octubre y noviembre de 2026 |

Los avisos amarillos de "borrador" o "contenido de ejemplo" están escritos en cada pantalla (`<AvisoBorrador>`). Se quitan cuando el texto definitivo esté listo.

No poner logos de organizaciones reales, ni mostrarlas como aliadas confirmadas, sin su autorización.

Otros textos por definir: la clínica jurídica ("por definir") en `src/components/FormularioOrientacion.tsx`.

Compromisos del piloto que la app todavía no cumple (están en `privacidad.json`): pedir que no se fotografíe a personas ni a menores, validar con apoyos antes de derivar, no derivar reportes que acusen a alguien, enviar el contacto a la clínica solo con autorización y borrarlo al cerrar el caso.
