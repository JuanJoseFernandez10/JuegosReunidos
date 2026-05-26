# 🎮 Juegos Reunidos

**Un portal web interactivo con juegos, tienda, y panel de administración — todo hecho con JavaScript, DOM, eventos, AJAX y mucho cariño.**

---

## 🧠 ¿De qué va esto?

Juegos Reunidos es mi proyecto de Desarrollo Web en JavaScript. La idea era crear una web que no solo se viera bonita, sino que **hiciera cosas de verdad**: que puedas registrarte, iniciar sesión, comprar productos en una tienda, jugar a una calculadora o una sopa de letras, y que todo se actualice sin tener que recargar la página constantemente.

Vamos, una aplicación web dinámica de las de antes, pero con JavaScript moderno.

---

## 🚀 ¿Qué tiene el proyecto?

### 🏠 Página principal
- Un panel de bienvenida con información del sitio.
- Formularios de **login y registro** que se muestran y ocultan dinámicamente con JavaScript (sin recargar).
- Botones interactivos: un **contador** y un modal de información.
- Atajos de teclado: pulsa la tecla **C** para incrementar el contador, **I** para abrir la información.

### 🧾 Registro e Inicio de Sesión
- Dos formularios completos con **validación en JavaScript**:
  - Campos obligatorios, longitud mínima, email con regex, contraseña segura.
  - **Estilos visuales**: cuando un campo es incorrecto se pone borde rojo, cuando es correcto borde verde.
  - Eventos de **focus/blur/change** en cada campo para dar feedback en tiempo real.
- Los usuarios se guardan en **localStorage** (no necesitamos base de datos para esto).
- La sesión se mantiene con **sessionStorage**.
- Los roles de **admin** y **usuario normal** se tienen en cuenta para mostrar ciertas cosas.

### 👤 Perfil de usuario
- Página de perfil protegida (solo visible si has iniciado sesión).
- Puedes **actualizar tu email y contraseña**.
- Botón de **"Dar de baja"** que elimina tus datos y cierra sesión.
- Todo con confirmación mediante modal.

### 🧮 Calculadora Científica
- Una calculadora funcional con operaciones básicas (+, -, ×, ÷) y avanzadas (√, log, ln).
- Se puede usar tanto con **click** como con **teclado**.
- Eventos: `click`, `dblclick`, `mouseover`, `mouseout`, `contextmenu`, `keydown`.
- Botón EXT para mostrar funciones extra.

### 🔤 Sopa de Letras
- Generas una cuadrícula del tamaño que quieras.
- Puedes añadir palabras en dirección derecha.
- Botón para **generar letras aleatorias** en las casillas vacías.
- Eventos: `mouseover/mouseout` en botones, atajos de teclado (**R** para reiniciar, **G** para generar).
- Usa bucles `for`, `getElementsByTagName`, manipulación de tablas.

### 🛒 Tienda con carrito
- **Carga de productos mediante AJAX**: `fetch()` a un archivo JSON local.
- **Tarjetas dinámicas** creadas con `createElement` y `appendChild`.
- **Búsqueda en tiempo real**: escribes y filtra productos mientras tecleas (con debounce).
- **Filtros por categoría**: botones para ver solo ropa, coleccionables, hogar...
- **Carrito de compra**: se añaden productos, se cuenta el total, se guarda en localStorage.
- **Doble click** en un producto abre un modal con su detalle.
- **Click derecho** en un producto muestra un toast de advertencia.
- Eventos: `mouseover/mouseout` para efecto hover, `dblclick` para detalle, `contextmenu` para menú contextual, `input` para búsqueda, `focus/blur` en el buscador.

### 👑 Panel de Administración
- **Carga de usuarios mediante AJAX** desde un JSON.
- **CRUD completo**: crear, leer, actualizar y eliminar usuarios.
- **Tabla dinámica** con botones de editar y eliminar por fila.
- **Gráfico circular** pintado con Canvas API (productos por categoría).
- **Zona de demostración del DOM** con botones para probar:
  - `createElement` + `appendChild`
  - `insertBefore`
  - `removeChild`
  - `classList.toggle`
  - `parentNode` / `children` / `nextElementSibling` / `previousElementSibling`
  - `getElementsByClassName`

### 📬 Contacto
- Formulario de contacto con diseño molón.
- Control de rango de satisfacción con evento `input` y `change`.
- Sin eventos inline (todo con `addEventListener`).

---

## 🛠️ Tecnologías usadas

| Tecnología | Para qué |
|------------|----------|
| **Astro** | Framework principal del proyecto (genera HTML estático + JS) |
| **Tailwind CSS** | Estilos rápidos y consistentes |
| **Flowbite** | Componentes de UI (carrusel) |
| **JavaScript (ES6+)** | Toda la lógica del frontend |
| **fetch API** | Peticiones AJAX a archivos JSON |
| **localStorage / sessionStorage** | Persistencia de datos en el navegador |
| **Canvas API** | Gráfico circular en el panel de admin |

---

## 📁 Estructura del proyecto

```
orbital-orbit/
├── public/
│   ├── assets/           # Imágenes (productos, sponsors, etc.)
│   └── data/             # Archivos JSON para AJAX
│       ├── productos.json
│       └── usuarios.json
├── src/
│   ├── components/
│   │   ├── Formulario/   # Login.astro, Register.astro
│   │   ├── Juegos/       # Calculadora.astro, SopaLetras.astro
│   │   ├── componentsHeader/  # Anclas.astro
│   │   └── componentsMain/    # Principal, Tienda, Admin, Perfil, Juegos
│   ├── layouts/          # Layout.astro
│   ├── pages/            # index, tienda, juegos, contacto, perfil...
│   ├── scripts/          # JavaScript puro
│   │   ├── auth.js
│   │   ├── api.js
│   │   ├── toast.js
│   │   ├── modal.js
│   │   ├── Entidades/Usuario.ts
│   │   └── Login-Register/
│   │       ├── validacionLogin.js
│   │       └── validacionRegister.js
│   └── styles/global.css
├── package.json
└── astro.config.mjs
```

---

## 🧪 Conceptos de JavaScript que se demuestran

### ✅ Manipulación del DOM
- `getElementById`, `querySelector`, `querySelectorAll`, `getElementsByClassName`, `getElementsByTagName`
- `textContent`, `innerText`, `innerHTML`
- `createElement`, `appendChild`, `insertBefore`, `removeChild`, `remove()`
- `parentNode`, `children`, `nextElementSibling`, `previousElementSibling`
- `classList.add`, `classList.remove`, `classList.toggle`, `classList.contains`
- Modificación de estilos inline (`style.borderColor`, `style.transform`, etc.)

### ✅ Eventos
- **Ratón**: `click`, `dblclick`, `mouseover`, `mouseout`, `contextmenu`
- **Teclado**: `keydown`, `keyup`
- **Formulario**: `submit`, `change`, `focus`, `blur`
- **Input**: `input`
- **Siempre con `addEventListener`** (nada de `onclick=""`)
- `event.preventDefault()` donde toca
- Uso del objeto `event`

### ✅ Formularios y validación
- Validación de campos vacíos, longitud, email (regex), contraseña
- Estilos visuales de error y éxito (bordes de colores)
- Mensajes de error dinámicos
- Validación en tiempo real con eventos `input`, `focus`, `blur`, `change`

### ✅ AJAX y asincronía
- `fetch()` a archivos JSON locales
- `async/await` en funciones asíncronas
- `then()` / `catch()` para manejo de promesas
- `response.json()` para convertir respuestas
- Manejo de errores con `try/catch`

### ✅ Manipulación dinámica de datos
- Renderizado de tarjetas con `forEach` y `map`
- Tablas dinámicas generadas desde datos
- Bucles `for`, `forEach`, `map`

### ✅ Buenas prácticas
- Código modular con `import`/`export`
- `const` y `let` en lugar de `var`
- Manejo de errores con try/catch
- Sin eventos inline
- Código limpio y comentado donde hace falta

---

## 🎯 Funcionalidades destacadas

- **CRUD completo** de usuarios en el panel de administración
- **Carrito de compra** en la tienda con persistencia en localStorage
- **Búsqueda en tiempo real** con debounce
- **Filtros por categoría** en la tienda
- **Modales dinámicos** (sistema propio con createElement)
- **Toasts o notificaciones** animadas
- **Gráfico circular** pintado con Canvas
- **Atajos de teclado** en varias secciones
- **Calculadora funcional** con soporte de teclado
- **Sopa de letras** generada dinámicamente

---

## 🚀 Cómo ejecutarlo

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Build producción
npm run build

# Vista previa del build
npm run preview
```

---

## 📝 Notas para el profesor

Este proyecto cubre prácticamente todos los criterios del RA de JavaScript, DOM, eventos y AJAX:

- ✅ TODO tipo de selección de elementos del DOM
- ✅ TODO tipo de modificación del DOM
- ✅ Creación y eliminación dinámica de nodos
- ✅ Navegación entre nodos
- ✅ Clases CSS dinámicas
- ✅ TODOS los eventos de ratón, teclado y formulario
- ✅ addEventListener en lugar de eventos inline
- ✅ Validación completa de formularios con estilos visuales
- ✅ AJAX con fetch, async/await, then/catch, JSON
- ✅ CRUD dinámico desde datos JSON
- ✅ Manipulación de arrays con for, forEach, map
- ✅ Carrito de compra
- ✅ Búsqueda en tiempo real
- ✅ Filtrado de datos
- ✅ Panel de administración con tabla dinámica
- ✅ Modales y toasts dinámicos
- ✅ Gráficos con Canvas
- ✅ Código modular y buenas prácticas
- ✅ Proyecto Angular separado con componentes, servicios, HttpClient y routing

---

Hecho por Juan José Fernández — 2º DAW
