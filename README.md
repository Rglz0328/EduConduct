# 🎓 EduConduct — Proyecto IIS

> Sistema web de seguimiento conductual y disciplinario estudiantil, desarrollado como parte del **Proyecto de la asignatura Introducción a la Ingeniería en Sistemas** — Universidad de El Salvador.

---

## 📋 Descripción

**EduConduct** es una plataforma web diseñada para modernizar el control disciplinario del **Centro Escolar Cantón El Norte** (municipio de Morazán Sur, departamento de Morazán), reemplazando los registros manuales en papel por un sistema digital centralizado, accesible y confiable.

El proyecto aplica conceptos fundamentales de:

- Desarrollo web con estándar de calidad
- Aseguramiento de Calidad de Software (SQA) bajo ISO/IEC 25010
- Control de versiones y trabajo colaborativo
- Ciclo de vida de pruebas (STLC)

---

## ✨ Funcionalidades

- Inicio de sesión para usuarios autorizados
- Registro de deméritos, reconocimientos y redenciones
- Consulta de historial disciplinario por estudiante
- Búsqueda inteligente de estudiantes
- Seguimiento disciplinario por grado académico
- Dashboard estadístico con indicadores generales y alertas conductuales
- Generación de citatorios e reportes institucionales
- Estadísticas semanales y mensuales
- Sincronización en tiempo real entre dispositivos

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Uso |
|---|---|
| HTML5 / CSS3 / JavaScript | Frontend y lógica del sistema |
| Firebase | Autenticación y base de datos en tiempo real |
| Git & GitHub | Control de versiones |
| Trello | Gestión de tareas |

---

## 🔄 Metodología

El desarrollo se organizó aplicando:

- Metodología **Agile / Scrum**
- Tablero **Kanban** para control de tareas
- **SQA** con enfoque preventivo basado en ISO/IEC 25010
- **STLC** (Software Testing Life Cycle): pruebas funcionales, de integración y de usabilidad

---

## 🌐 Versiones del Proyecto

### 🔹 Versión A
Prototipo funcional inicial utilizado como base para pruebas y detección de errores.

### 🔹 Versión B
Versión refactorizada tras el proceso de testing. Correcciones principales:
- Eliminación de `localStorage`, dejando **Firebase** como única fuente de datos
- Rediseño de interfaz (sidebar lateral, glassmorphism, diseño responsive)
- Corrección de eventos dinámicos con delegación de eventos (`document.addEventListener`)
- Integración de ficha del estudiante y formulario disciplinario en una sola sección
- Filtros de historial, búsqueda dinámica y mensajes de confirmación visual

👉 **[https://educonduct-2c72b.web.app/](https://educonduct-2c72b.web.app/)**

---

## 📐 Calidad del Software (SQA)

El proyecto aplica las siguientes características de calidad definidas en **ISO/IEC 25010**:

| Característica | Métrica definida |
|---|---|
| Adecuación funcional | 100% de acciones registradas correctamente en BD |
| Eficiencia de desempeño | Tiempo de respuesta ≤ 2 segundos |
| Compatibilidad | Datos consistentes en computadora y móvil |
| Usabilidad | Registro de acción disciplinaria en < 10 segundos |
| Fiabilidad | Datos sincronizados correctamente entre dispositivos |
| Seguridad | Solo usuarios autorizados pueden acceder |
| Mantenibilidad | Código organizado en módulos claramente identificados |
| Portabilidad | Ejecución correcta en distintos navegadores modernos |

---

## 👥 Integrantes

| Nombre | Carnet |
|---|---|
| Josué Benjamín Cuellar Fuentes | CF24022 |
| Roberto Carlos Arteaga Cruz | AC25018 |
| Rosmery Eunice Guevara Amaya | GA20070 |
| Emerson Yahir Rivas López | RL23011 |
| Ricardo René Ramírez Sandoval | RS26001 |
| José Rodrigo Lemus Cardona | LC23013 |

---

## 🏫 Institución

**Universidad de El Salvador (UES)**  
Facultad Multidisciplinaria de Occidente  
Departamento de Ingeniería y Arquitectura  
Ingeniería en Desarrollo de Software  

Asignatura: Introducción a la Ingeniería en Sistemas — Ciclo I / Primer año  
Coordinadora de Cátedra: Angela Dolores López de Granillo  
Tutor GT03: Daniel Eduardo Hurtado Herrera

---

## 📁 Recursos

- 📂 [Anexos en Google Drive](https://drive.google.com/drive/folders/1yUryCvVHWbCbhUolIMGcJ2sLpB0mOn71?usp=drive_link)
