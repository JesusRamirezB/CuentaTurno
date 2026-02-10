# CuentaTurno ⏱️

**CuentaTurno** es una web app ligera, diseñada bajo el enfoque *mobile-first*, para gestionar turnos por tiempo en inflables durante eventos o fiestas comunitarias.

El sistema está pensado para situaciones de alto caos donde una sola persona debe gestionar el flujo. Aunque haya múltiples inflables, la app centraliza el control en una sola lista de turnos, permitiendo que los niños se muevan libremente mientras el tiempo corre.

---

## 🎯 Objetivo

Facilitar el control de tiempos y la rotación de niños en un entorno ruidoso y al aire libre, proporcionando una interfaz visual de "cero fricción" que pueda ser operada por una sola persona en segundos.

---

## 🧩 Características Principales

### Gestión Rápida
- **Creación instantánea de turnos:** Un solo toque para iniciar un nuevo cronómetro.
- **Interfaz minimalista:** La vista principal solo muestra el número de turno y el tiempo restante.

### Alta Visibilidad
- **Cronómetro visual:** Barra de progreso circular fácil de leer a distancia.
- **Alertas visuales claras:** Al finalizar un turno, la tarjeta cambia a rojo intenso y parpadea para llamar la atención periférica.

### Control Detallado (Modal)
Al tocar un turno activo, se abre un modal para gestión:
- Visualización de hora de inicio, tiempo total y restante.
- Campo opcional para añadir nombre o descripción rápida.
- **Botón de extensión:** Agregar más tiempo al turno actual rápidamente.
- **Finalizar turno:** Retira el turno de la lista activa.

### Funcionamiento Offline
- **Persistencia local:** Todos los datos (turnos activos e historial) se guardan en el `LocalStorage` del navegador.
- **No requiere internet ni backend:** Funciona perfectamente en zonas sin cobertura.

---

## 🛠️ Stack Tecnológico

- **Frontend Framework:** React JS
- **Build Tool:** Vite
- **Estado/Persistencia:** LocalStorage API
- **Estilos:** CSS (Diseño responsivo y de alto contraste)

---

## 🚀 Instalación y Uso Local

Esta aplicación no requiere un servidor backend. Puedes ejecutarla localmente en tu máquina de desarrollo.

### Prerrequisitos

- Node.js (Versión LTS recomendada) instalado.

### Pasos

1.  **Clonar el repositorio:**
    ```bash
    git clone [https://github.com/tu-usuario/cuentaturno.git](https://github.com/tu-usuario/cuentaturno.git)
    cd cuentaturno
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    ```

3.  **Iniciar el servidor de desarrollo:**
    ```bash
    npm run dev
    ```

4.  **Abrir en el navegador:**
    La terminal te mostrará la URL local, usualmente:
    `http://localhost:5173`

---

## 📱 Decisiones de Diseño

El diseño de la interfaz (UI/UX) responde a necesidades específicas del entorno de uso:

- **Optimizado para exteriores:** Uso de colores de alto contraste para legibilidad bajo el sol.
- **Uso con una mano:** Botones grandes y ubicados en zonas de fácil alcance.
- **Carga cognitiva mínima:** Se eliminó cualquier elemento innecesario para que el operador solo se enfoque en los tiempos activos.

---

## 📌 Casos de Uso

- Inflables en fiestas comunitarias o cumpleaños.
- Control de tiempo en juegos mecánicos infantiles.
- Estaciones de videojuegos o realidad virtual en eventos.
- Cualquier sistema simple que requiera gestionar turnos por tiempo limitado.

---

## 🔮 Posibles Mejoras Futuras

- [ ] Alerta sonora o vibración al finalizar un turno.
- [ ] Configuración personalizable del tiempo por defecto (ej. cambiar de 10 a 15 mins).
- [ ] Exportar historial de turnos (CSV/JSON) para control de caja.
- [ ] Modo "Pantalla Completa" para evitar distracciones del navegador móvil.

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.