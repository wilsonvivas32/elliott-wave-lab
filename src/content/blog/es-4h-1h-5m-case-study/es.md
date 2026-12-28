---
title: "Caso práctico ES: contar la tendencia de 4H, el setup de 1H y el disparo de 5M"
excerpt: Un ejemplo trabajado en ES cierra primero la tendencia de 4 horas, nombra la pausa de Onda 2 en 1 hora y espera una vela de disparo en 5 minutos. El stop queda justo más allá de esa vela. La primera escala es 2:1; después se sigue el resto.
seoTitle: "Caso Elliott ES | tendencia 4H, setup 1H, 5M"
description: Recorre un caso práctico de ondas de Elliott en ES: cierra la tendencia de 4H, nombra el setup de Onda 2 en 1H, dispara en 5M, stop más allá de la vela, 2:1 y seguimiento con RSI(13).
date: 2026-12-28
category: trading
tags: [caso-practico, es, multi-temporalidad, onda-3, 4h, 5m, rsi-13]
practice: ch7
---

Un conteo que vive en un solo gráfico es un boceto. La cinta de 5 minutos puede imprimir un cinco limpio mientras el gráfico de 4 horas sigue dentro de una corrección. El gráfico de 4 horas puede nombrar una Onda 3 mientras el de 5 minutos todavía termina la Onda 2. El temario Elliott Wave DNA de Wilson Vivas mantiene esos trabajos separados: el marco mayor nombra la tendencia, el marco intermedio nombra el setup y el marco menor imprime el disparo.

Este artículo es un **ejemplo didáctico trabajado** en ES, el futuro E-mini S&P 500. Los precios están etiquetados para que la aritmética se vea. No son una llamada en vivo para el 28 de diciembre de 2026, ni un pronóstico. La misma pila vale para GC o cualquier otro futuro líquido: 4H para el sesgo, 1H para la pausa que pretendes operar, 5M para la vela que inicia la onda motriz.

El método detrás de la pila ya está en el blog del laboratorio. La alternancia y la secuencia 4H / 1H y después 5M están en [La regla de alternancia y el conteo de ondas en varios marcos temporales](/blog/alternation-multi-timeframe-counting). Los tickets conservador y agresivo viven en [Entradas conservadoras vs agresivas: operar correcciones con riesgo definido](/blog/conservative-vs-aggressive-entries). Este caso práctico recorre un largo en ES desde la etiqueta de 4H hasta el fill de 5M, y después la primera escala y el seguimiento.

:::rules Tres gráficos, tres trabajos
1. 4H nombra la tendencia. El trabajo conservador se queda con ese sesgo.
2. 1H nombra el setup: una Onda 2, Onda 4 u Onda B terminada del grado que operas.
3. 5M imprime la vela de disparo. Stop justo más allá de esa vela. Primera escala 2:1, después seguimiento.
:::

## El gráfico didáctico, en un párrafo

En el gráfico de 4H, ES ha terminado una Onda 1 alcista de **5480** a **5680** y un Zig-Zag de Onda 2 hasta **5560**. La Onda 2 retrocedió el 60% de la Onda 1 y respetó el origen en 5480. El gráfico de 4H está ahora en Onda 3. En el gráfico de 1H, esa Onda 3 de 4H ha impreso su propia Onda (1) de **5560** a **5640**, y después un retroceso de Onda (2) hasta **5592**. La Onda (2) retrocedió el 60% de la Onda (1) y respetó 5560. En el gráfico de 5M, después de ese mínimo de 1H, una vela de disparo imprime un máximo de **5600.00** y un mínimo de **5588.00**. El largo es una compra un tick por encima de ese máximo. El stop inicial queda un tick por debajo de ese mínimo. El RSI(13) en 1H y 5M gira al alza con el precio, sin divergir contra el nuevo tramo motriz.

Ten presentes los paréntesis. La Onda (1) y la Onda (2) en 1H son subondas de la Onda 3 de 4H. No son un conteo nuevo de 4H.

:::callout Precios didácticos, no un ticket en vivo
5480, 5680, 5560, 5640, 5592, 5600.00 y 5588.00 existen para que compruebes cada ratio y cada distancia de stop. Sustitúyelos por los pivotes vivos de ES en tu gráfico. No copies estos números a una orden.
:::

## Paso 1 — 4H nombra la tendencia

Abre primero el gráfico de 4H. Haz una sola pregunta: ¿el grado mayor está en Fase Motriz o en Fase Correctiva, y en qué dirección?

En este ejemplo el swing de 4H es motriz y alcista:

- Onda 1: **5480 → 5680**. Longitud = 200 puntos.
- Onda 2: **5680 → 5560**. Retroceso = 120 / 200 = **60%**, dentro de la banda DNA de Onda 2 de 50%–61.8%, y no más superficial que 38.2%.
- El mínimo de Onda 2 en **5560** se queda por encima del origen **5480**. La Regla cardinal 1 se mantiene.
- El siguiente trabajo de 4H es la Onda 3. La Onda 3 nunca es la más corta de las Ondas 1, 3 y 5, y el mapa DNA suele buscar el 161.8%–200% de la Onda 1 proyectado desde el final de la Onda 2. Desde 5560, el 100% de la Onda 1 es **5760**. El 161.8% es **5883.60**. Esos son objetivos posteriores, no la entrada de 5M.

Las tres pruebas del impulso están en [Las tres reglas inquebrantables de los impulsos de Elliott](/blog/three-unbreakable-impulse-rules). La personalidad coincide con las etiquetas: la Onda 1 fue dudada, la Onda 2 fue una prueba profunda, y la Onda 3 es la expansión que el gráfico de 4H ya puede empezar. Ese mapa de carácter está en [Personalidad de las ondas: leer el carácter de cada onda de Elliott](/blog/wave-personality-characteristics).

Si el gráfico de 4H siguiera dentro de la Onda 2, no habría trade de Onda 3. Si la Onda 2 hubiera atravesado 5480, el impulso alcista estaría muerto. Si la Fase Motriz de 4H ya fuera un cinco terminado con divergencia del RSI(13) en la Onda 5, no estarías cazando una Onda 3 nueva de 4H. Primero el sesgo. Después el setup.

:::callout Sesgo conservador
El estilo conservador DNA opera a favor de la tendencia mayor de 4H / 1D. En este ejemplo esa tendencia es alcista. Un corto de 5M contra una Onda 3 viva de 4H es un fade, no este caso práctico.
:::

## Paso 2 — 1H nombra el setup

Baja a 1H solo cuando 4H haya nombrado la Onda 3. El gráfico de 1H debe mostrar el **interior** de esa Onda 3, no una campaña rival.

En este ejemplo la estructura de 1H es:

- Onda (1): **5560 → 5640**. Longitud = 80 puntos. Es el primer tramo motriz de la Onda 3 de 4H.
- Onda (2): **5640 → 5592**. Retroceso = 48 / 80 = **60%**, otra vez dentro de 50%–61.8%.
- El mínimo de Onda (2) en **5592** se queda por encima de **5560**. El origen del impulso de 1H se mantiene. Ese print de 5560 es también el mínimo de la Onda 2 de 4H, así que los dos grados comparten un suelo.
- Por dentro, la Onda (2) se lee como Zig-Zag: la Onda A deja 5640, la Onda B se queda corta de 5640, la Onda C termina cerca de 5592 y rompe el final de A. Las reglas de la familia Zig-Zag están en [Patrones correctivos explicados: Zig-Zag, Planas y Triángulos](/blog/corrective-wave-patterns).

La Onda 2 es la zona de preparación, no el fill. El gráfico de 1H ha nombrado una pausa terminada. Todavía no ha impreso el disparo de 5M. Comprar el primer rebote desde 5592 porque “la Onda 2 parece hecha” es cómo se entra en medio de la Onda C.

Fibonacci en este grado usa el mismo conjunto DNA: 23.6, 38.2, 50, 61.8, 78.6, 100, 123.6, 161.8, 200. La Onda (2) al 60% está en la banda habitual. Si una medición de grado mayor también cae cerca de 5592 — por ejemplo un retroceso del 38.2% de todo el swing de Onda 1–2 de 4H — ese grupo es una zona de confluencia, cubierta en [Zonas de confluencia de Fibonacci: apilar retrocesos y extensiones en gráficos de ondas de Elliott](/blog/fibonacci-confluence-zones). La confluencia ordena la pausa. No sustituye el disparo de 5M.

El RSI(13) en 1H pertenece aquí como chequeo de momentum, no como oscilador 70/30. Durante la Onda (2), el RSI debe enfriarse desde el empuje de la Onda (1) sin imprimir un colapso que diga que la idea de Onda 3 de 4H ya está agotada. El emparejamiento de ratio y oscilador está en [Combinar ratios de Fibonacci y RSI(13) para localizar la Onda 3 y la Onda 5](/blog/fibonacci-rsi-wave-3-and-5). En un arranque de Onda 3 quieres el RSI girando otra vez al alza con las primeras velas motrices de 5M. No quieres una Onda (2) de 1H que ya parezca una Onda 5 de un impulso terminado.

:::callout La Onda (2) de 1H no es la Onda 4 de 4H
Un retroceso de 1H del 60% dentro de una Onda 3 joven de 4H es una Onda (2) interna. Reetiquetarla como Onda 4 de 4H porque el gráfico de 1H parece completo es un error de grado. En cada grado cuenta solo del 1 al 5 y de la A a la C.
:::

## Paso 3 — 5M imprime el disparo

El gráfico de 5M es el zoom de ejecución. No puede reescribir la Onda 3 de 4H ni la Onda (2) de 1H. Su trabajo es mostrar que la pausa de 1H ha terminado y que ha empezado una vela motriz nueva.

En este ejemplo, después del mínimo de 1H en 5592:

- 5M imprime un giro pequeño: un mínimo más alto se mantiene por encima de 5588, y después una vela de disparo cierra al alza.
- Máximo de la vela de disparo: **5600.00**. Mínimo de la vela de disparo: **5588.00**.
- Entrada: buy stop un tick de ES por encima del máximo de disparo → **5600.25**.
- Stop inicial: un tick de ES por debajo del mínimo de disparo → **5587.75**.
- Riesgo por unidad de contrato: 5600.25 − 5587.75 = **12.50 puntos**.

La vela de disparo es la primera barra de 5M que prueba el giro después de la pausa nombrada de 1H. No es el tick más bajo de la Onda (2), ni una persecución de la tercera o cuarta barra impulsiva de 5M cuando el movimiento ya salió de la zona. Si 5M sigue imprimiendo mínimos más bajos bajo 5592, la Onda (2) no ha terminado y no hay disparo.

El RSI(13) en 5M debe enganchar al alza con esa vela de disparo. Una compra de 5M mientras el RSI sigue haciendo mínimos más bajos es un fill de esperanza. Una compra de 5M después de que el RSI ya divergió a la baja en un máximo local es un fill tardío. El momentum debe coincidir con el arranque de la Onda (3) de este impulso de 1H, que es también la continuación de la Onda 3 de 4H.

:::callout Disparo, después stop
El marco mayor nombra la onda. El marco menor imprime la vela de disparo. El stop inicial queda justo más allá de esa vela. Si no hay vela de disparo, no hay trade.
:::

## Paso 4 — primero 2:1, después seguimiento

Cuando el fill es 5600.25 y el stop es 5587.75, el primer objetivo es **2:1**:

- Riesgo = 12.50 puntos.
- Distancia 2:1 = 25.00 puntos.
- Primera escala = 5600.25 + 25.00 = **5625.25**.

Toma el parcial en 5625.25. Sigue el resto detrás de pivotes nuevos confirmados de 5M o 1H: el primer mínimo más alto de 5M después del fill, y después el mínimo más alto de 1H cuando la Onda (3) haya impreso su propia Onda (1) y Onda (2). El seguimiento puede moverse a favor del trade. No puede saltar otra vez a través del stop original de la vela de disparo para “dar aire” al trade.

El mapa DNA de Onda 3 sigue por encima de la escala 2:1. Desde el mínimo de Onda (2) de 1H en 5592:

- 100% de la Onda (1) = 5592 + 80 = **5672**.
- 161.8% de la Onda (1) = 5592 + 129.44 = **5721.44**.

5625.25 llega bastante antes que 5672, así que la primera escala no exige que la Onda (3) termine. Después del parcial, el resto puede trabajar hacia 5672 y 5721.44 mientras el seguimiento sigue la estructura. La canalización puede añadir un chequeo de pendiente en el mismo impulso de 1H, como en [Canalización de ondas de Elliott: proyectar objetivos de Onda 3, Onda 4 y Onda 5](/blog/elliott-wave-channeling-targets). La regla del caso práctico se queda simple: el primer dinero en 2:1, después seguimiento.

Si la distancia desde un disparo legal hasta el primer objetivo DNA no puede pagar 2:1, pasa. Una etiqueta de Onda 3 no es razón para aceptar un ticket 1:1.

## Qué mata este conteo

Escribe los precios de muerte antes del fill.

- **Fallo del disparo de 5M.** El precio atraviesa 5587.75. La vela de disparo ya no existe. Sal. La idea de Onda (2) de 1H puede seguir viva, pero este ticket no.
- **Fallo del impulso de 1H.** El precio atraviesa **5560**. La Onda (2) ha roto el origen de la Onda (1). El setup de Onda 3 de 1H está muerto.
- **Fallo del impulso de 4H.** El precio atraviesa **5480**. La Onda 2 del impulso de 4H ha roto el origen. El conteo alcista mayor está muerto.

El stop de trabajo de este ticket es el stop de la vela de disparo de 5M. Las líneas 5560 y 5480 son las invalidaciones estructurales de los grados superiores. Si 5M te saca y 5560 sigue en pie, puedes recontar y esperar un disparo nuevo. No puedes ensanchar 5587.75 hasta 5560 para que el primer ticket sobreviva.

Mantén un conteo primario y un alternativo mientras la pausa termina. Si la Onda (2) de 1H es en realidad la Onda B de una corrección mayor, el largo es la campaña equivocada. Esa disciplina está en [Superar el sesgo de confirmación en el conteo de ondas de Elliott: conteo primario vs. conteos alternativos](/blog/confirmation-bias-elliott-wave-counting). El efectivo es válido mientras 4H, 1H y 5M no coinciden.

## La misma pila en GC

Los futuros del oro usan los mismos tres trabajos. Nombra la tendencia de 4H. Nombra la pausa de 1H. Dispara en 5M. Stop justo más allá de la vela de disparo. Escala en 2:1. Seguimiento. El RSI(13) sigue chequeando el momentum.

GC suele imprimir rangos más anchos y extensiones de Onda 3 más rápidas que ES, así que la vela de disparo de 5M puede ser más alta y el riesgo de 12.50 puntos de ES no se transfiere. Mide la vela de disparo viva. Conserva el origen de 4H como línea dura. No importes distancias en puntos de ES a un gráfico de GC, y no dejes que un pico de 5M en GC anule una Onda 2 de 4H que todavía no ha terminado.

## Errores habituales del caso práctico

- **Empezar en 5M.** Un cinco limpio de 5M contra una Onda 2 de 4H sin terminar es un scalp contra tendencia con disfraz de Onda 3.
- **Tratar la Onda (2) de 1H como Onda 4 de 4H.** El grado pertenece al gráfico mayor. Los paréntesis mantienen honestas las subondas.
- **Comprar el mínimo de Onda (2) de 1H sin vela de disparo de 5M.** La pausa todavía puede imprimir un tick más de Onda C.
- **Poner el stop a un número redondo de puntos desde la entrada.** El stop inicial pertenece justo más allá de la vela de disparo. Las líneas estructurales en 5560 y 5480 son invalidaciones, no una licencia para ignorar el disparo.
- **Saltar la escala 2:1 porque el 161.8% “es el objetivo de verdad”.** Primera escala en 2:1. Sigue el resto hacia las extensiones DNA.
- **Ignorar el RSI(13) en el disparo.** Un arranque de Onda 3 quiere momentum girando con el precio. Una divergencia contra el nuevo tramo es razón para esperar.
- **Copiar los precios didácticos a un gráfico en vivo.** Los números son un ejemplo trabajado. Los pivotes vivos de ES los sustituyen.

## Lista práctica

1. Abre 4H. Nombra Motriz o Correctiva, y la dirección. Conservador: solo con ese sesgo.
2. Confirma las reglas del impulso de 4H si la fase es motriz: la Onda 2 respeta el origen, la Onda 3 no es la más corta, la Onda 4 se queda fuera de la Onda 1.
3. Baja a 1H. Nombra la pausa que pretendes operar. En este ejemplo, la Onda (2) de 1H de la Onda 3 de 4H.
4. Comprueba la banda de Onda 2 de 1H (50%–61.8% de la Onda (1)) y el interior del Zig-Zag. El RSI(13) debe enfriarse y después estar listo para girar.
5. Baja a 5M solo cuando 1H haya nombrado una pausa terminada. Espera la vela de disparo.
6. Compra un tick por encima del máximo de disparo. Stop un tick por debajo del mínimo de disparo.
7. Marca 2:1 desde ese riesgo. Toma el parcial ahí. Sigue el resto detrás de pivotes nuevos.
8. Escribe 5560 y 5480 como invalidaciones de grado. Si 4H, 1H y 5M no coinciden, espera.

:::rules Reglas clave
1. 4H nombra la tendencia. 1H nombra el setup. 5M imprime el disparo. No inviertas ese orden.
2. En este ejemplo didáctico de ES, la Onda 2 de 4H respeta 5480, la Onda (2) de 1H respeta 5560, y la vela de disparo de 5M es 5600.00 / 5588.00.
3. Entra un tick más allá de la vela de disparo. Coloca el stop inicial justo más allá del lado opuesto de esa vela.
4. Toma la primera escala en 2:1. Sigue el resto. Usa el RSI(13) para confirmar el momentum en el disparo y para vigilar después el agotamiento de la Onda 5 o de la Onda C.
5. Si el disparo falla, sal. Si se rompe 5560 o 5480, el grado correspondiente está muerto. No ensanches el stop para salvar la historia.
:::

El capítulo **Ejecución de operaciones** es el suelo de práctica de este ticket: Onda 3 larga conservadora, Onda 3 corta agresiva, Onda 5 conservadora y Onda C de Zig-Zag, cada uno con entrada, stop y objetivo ya definidos. Practica esos tres niveles ahí, y después reconstruye la misma pila 4H / 1H / 5M en un gráfico vivo de ES o GC antes de fiarte de una vela de disparo.
