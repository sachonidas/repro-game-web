# 🧬 ICSI Lab — Simulador de microinyección espermática (FIV/ICSI)

Juego de navegador para aprender el **protocolo ICSI** de la fertilización in vitro,
manejando las **micropipetas del laboratorio** con:

- 🕹️ **Mando/gamepad** (joystick + 🄰/🄱)
- 📱 **Táctil en móvil** (joystick virtual + botones en pantalla)
- ⌨️ **Teclado** (WASD/flechas + Espacio/X)

Con **3 niveles de dificultad**, **progreso guardado** en el navegador y
explicación real de cada paso del protocolo.

## Cómo abrirlo

- Doble clic en `index.html`, o
- `node servidor.mjs` → http://localhost:8080 (con `PORT=8081 node servidor.mjs` cambias de puerto).

> 📱 En móvil: mejor en **horizontal**; usa el botón **⛶** para pantalla completa.
> El joystick virtual aparece donde apoyes el dedo en la **mitad izquierda** de la pantalla,
> y los botones 🄰/🄱 están a la derecha.

## Las 6 fases del protocolo

1. **Alineación del oocito** — gira el oocito para dejar el cuerpo polar a las 6 en punto (evita dañar el huso meiótico).
2. **Fijación con pipeta succionadora** — ajusta la succión a la banda verde sin deformar el oocito.
3. **Selección y captura del espermatozoide** — elige el de mejor morfología/motilidad (⭐⭐⭐) y aspíralo.
4. **Atravesar la zona pelúcida** — entra por las 3 en punto y atraviesa hasta la membrana opuesta sin temblar.
5. **Microinyección final** — aspira citoplasma (el «rebojo»), deposita el espermatozoide y retira la aguja.
6. **🧪 Modo libre · las DOS pipetas** — el reto final: coordina la **pipeta succionadora** (stick izquierdo / WASD / joystick táctil izquierdo) **y** la **aguja de microinyección** (stick derecho / IJKL / joystick táctil derecho) al mismo tiempo: fija el oocito por succión, captura el espermatozoide, pínchalo e inyecta. También accesible desde el botón «Modo libre» del menú.

Cada fase da hasta ⭐⭐⭐ (puntuación 60/85/95). Las fases se desbloquean con estrellas.

## Controles

Como en el laboratorio real: **la mano izquierda maneja la pipeta succionadora (holding)**
y **la derecha la aguja de microinyección** (la dominante inyecta).

| Acción | Táctil | Mando | Teclado |
|---|---|---|---|
| **Pipeta succionadora** (lado izq.) | Joystick virtual izquierdo (rosa) | Stick izquierdo / cruceta | WASD o flechas |
| **Aguja de microinyección** (lado der.) | Joystick virtual derecho (cian) | Stick derecho | IJKL |
| Succión / presionar / avanzar (🄰) | Botón 🄰 — abajo a la **izquierda** | 🄰 / ○ | Espacio, Enter, Z |
| Capturar / pinchar / inyectar (🄱) | Botón 🄱 — abajo a la **derecha** | 🄱 / ✕ | X |
| Salir del nivel | — | — | Esc |
| Pantalla completa | Botón ⛶ | — | — |

### 👥 Modo cooperativo (2 jugadores)

Actívalo con el botón **👥 Cooperativo: sí/no** del menú. Cada jugador lleva una "mano" del embriólogo,
**tal y como se reparten las manos en el laboratorio real**:

- **Jugador 1 = la pipeta succionadora / holding** (rosa, lado IZQUIERDO): stick izquierdo + 🄰
- **Jugador 2 = la aguja de microinyección** (cian, lado DERECHO): stick derecho + 🄱

Según el dispositivo:

| Setup | Jugador 1 (pipeta holding) | Jugador 2 (aguja) |
|---|---|---|
| 🎮 1 mando compartido | Stick izquierdo + 🄰 | Stick derecho + 🄱 |
| 🎮🎮 2 mandos | Mando 1: stick izq. + 🄰 | Mando 2: stick izq. + 🄰 (acción de aguja) |
| ⌨️ Teclado compartido | WASD/flechas + Espacio | IJKL + X |
| 📱 Móvil/tablet compartida | Mitad izquierda + botón 🄰 (abajo-izquierda) | Mitad derecha + botón 🄱 (abajo-derecha) |

Los botones 🄰/🄱 viven siempre en **esquinas opuestas** (🄰 abajo-izquierda, 🄱 abajo-derecha),
así que en móvil cada jugador usa un extremo de la pantalla sin estorbarse.
El HUD muestra los roles de cada fase (`👥 J1 pipeta… J2 aguja…`) y cada pantalla de intro
indica quién conduce esa fase. En la fase 6 (modo libre) los dos trabajan a la vez.

El modo cooperativo se guarda junto con el resto de preferencias y afecta solo al control:
las puntuaciones se comparten (es una sóla incubadora 😉).

### 📳 Vibración háptica

- **Móvil** → vibración nativa del sistema (`navigator.vibrate`).
- **Mando** → rumble dual (motor fuerte y débil) donde el navegador lo soporte (Chrome/Edge).
- Se activa en los momentos clave: succión excesiva, captura (según calidad del espermatozoide),
  la aguja "comiendo pared" al atravesar la zona, aviso de daño, niveles de rebojo, punción, inyección.
- Botón **📳 Vibración: sí/no** en el menú (la preferencia se guarda).

> ⚠️ Juego educativo: el entrenamiento real se hace en laboratorio, con óvulos de práctica y supervisión.
