
# 🎓 Generador de Código Único Estudiantil (CUE)

![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?logo=vite)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript)
![License](https://img.shields.io/badge/License-MIT-green)

Aplicación web reactiva que genera un Código Único Estudiantil (CUE) basado en datos personales y matrícula, con actualización automática en tiempo real. Inspirado en el formato CURP pero adaptado para entornos educativos.

## 🚀 Instalación

### Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/cue-generator.git
cd cue-generator
```

### Instalar dependencias

```bash
npm install
```

## 💻 Ejecución

### Modo desarrollo (con hot-reload)

```bash
npm run dev
```

La aplicación estará disponible en: `http://localhost:5173`

## 📁 Estructura del Proyecto

```
cue-generator/
├── src/
│   ├── components/
│   │   ├── Form.jsx           # Componente del formulario
│   │   └── CueDisplay.jsx     # Componente de visualización del CUE
│   ├── constants/
│   │   └── estados.js         # Lista de estados de México
│   ├── utils/
│   │   └── cueGenerator.js    # Lógica de negocio (funciones puras)
│   ├── App.jsx                # Componente principal
│   ├── App.css                # Estilos globales
│   └── main.jsx               # Punto de entrada
├── index.html                 # HTML principal
├── package.json               # Dependencias y scripts
├── vite.config.js             # Configuración de Vite
└── README.md                  # Este archivo
```

## 🧮 Algoritmo de Generación

El CUE sigue el formato: `[4 Letras][6 Dígitos Fecha][1 Letra Género][2 Letras Estado]-[Suma Matemática]`

### 1. Las 4 Letras Iniciales
| Posición | Regla | Ejemplo (Perez Lopez Juan) |
|----------|-------|---------------------------|
| 1ª Letra | Primera letra del Apellido Paterno | **P** |
| 2ª Letra | Primera vocal interna del Apellido Paterno | **E** (P**e**rez) |
| 3ª Letra | Primera letra del Apellido Materno | **L** |
| 4ª Letra | Primera letra del Nombre | **J** |

**Resultado:** `PELJ`

### 2. Los 6 Dígitos de Fecha (YYMMDD)
- Formato: Año (2 dígitos) + Mes (2 dígitos) + Día (2 dígitos)
- Ejemplo: 2000-05-15 → `000515`

### 3. Género y Estado
- Género: `H` (Hombre) o `M` (Mujer)
- Estado: Código de 2 letras (ej: NL, DF, JC)
- Ejemplo: `H` + `NL` = `HNL`

### 4. Validación Matemática
- Tomar los últimos 4 dígitos de la matrícula
- Sumar cada dígito individualmente
- Ejemplo: Matrícula `202315984` → últimos 4: `5, 9, 8, 4` → Suma = `26`

### 5. Resultado Final
- Unir todo con guión al final: `PELJ000515HNL-26`

## 📝 Ejemplo de Uso

### Datos de Entrada
| Campo | Valor |
|-------|-------|
| Nombre(s) | Juan |
| Apellido Paterno | Perez |
| Apellido Materno | Lopez |
| Fecha de Nacimiento | 2000-05-15 |
| Género | Hombre (H) |
| Entidad Federativa | Nuevo León (NL) |
| Matrícula | 202315984 |

### Proceso
1. **Letras:** P + E + L + J = `PELJ`
2. **Fecha:** 2000-05-15 = `000515`
3. **Género/Estado:** H + NL = `HNL`
4. **Suma:** 5+9+8+4 = `26`
5. **CUE Final:** `PELJ000515HNL-26`

### Resultado Esperado
```
PELJ000515HNL-26
```

## ✅ Validaciones

### Matrícula (9 dígitos numéricos)
- ❌ `23232323` → Error: "Debe tener exactamente 9 dígitos"
- ❌ `2023A5984` → Error: "Solo números"
- ✅ `202315984` → Válido

### Campos de Texto
- No permiten ingresar números
- Convierten automáticamente a mayúsculas
- Normalizan acentos (Á→A, É→E, Ñ→N, etc.)

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| React | 18.2 | Biblioteca principal para UI |
| Vite | 5.0 | Build tool y dev server |
| JavaScript | ES6+ | Lógica de negocio |
| CSS3 | - | Estilos y diseño responsive |

## 🤔 Pregunta de Reflexión

### ¿Cómo gestionaste la reactividad en este proyecto?

La reactividad en este proyecto se gestionó utilizando los hooks de React de la siguiente manera:

1. **`useState` para el estado local**: El formulario mantiene su estado en `formData`. Cada vez que el usuario interactúa con cualquier campo, se actualiza el estado de manera inmutable, lo que desencadena un re-render.

2. **`useMemo` para valores derivados**: El CUE es un valor derivado del estado, no un estado independiente. Se usa `useMemo` con `formData` como dependencia para:
   - Calcular el CUE solo cuando los datos cambian
   - Evitar cálculos innecesarios
   - Optimizar el rendimiento

3. **`useCallback` para funciones**: Los manejadores de eventos están memoizados con `useCallback` para prevenir re-renders innecesarios de componentes hijos.

4. **Flujo de datos unidireccional**: Los datos fluyen desde el estado (`formData`) hacia los componentes hijos y hacia el cálculo del CUE. No hay manipulación directa del DOM; todo se maneja a través del estado de React.

5. **Funciones puras**: La lógica de generación del CUE está separada en funciones puras que reciben datos y retornan resultados sin efectos secundarios, facilitando las pruebas y el mantenimiento.

Este enfoque garantiza que la aplicación sea completamente reactiva, actualizando el CUE en tiempo real con cada cambio en los campos del formulario, cumpliendo con el requisito de no tener botones de "calcular" o "generar".

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor, sigue estos pasos:

1. Fork el proyecto
2. Crea tu rama de características (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**Tu Nombre**
- GitHub: RaúlCiriaco

## 📊 Estado del Proyecto

![Status](https://img.shields.io/badge/status-completed-brightgreen)
![Last Commit](https://img.shields.io/github/last-commit/tu-usuario/cue-generator)
![Issues](https://img.shields.io/github/issues/tu-usuario/cue-generator)

---

⭐ Si este proyecto te fue útil, considera darle una estrella en GitHub.

## Comandos para subir a GitHub:

```bash
# Inicializar git
git init

# Agregar todos los archivos
git add .

# Commit inicial
git commit -m "Initial commit: Generador de Código Único Estudiantil (CUE)"

# Agregar el repositorio remoto
git remote add origin https://github.com/tu-usuario/cue-generator.git

# Subir a GitHub
git branch -M main
git push -u origin main
```

Este README incluye:
- ✅ Descripción completa del proyecto
- ✅ Instrucciones de instalación claras
- ✅ Explicación del algoritmo
- ✅ Ejemplos de uso
- ✅ Pregunta de reflexión requerida
- ✅ Badges para mostrar estado
- ✅ Estructura profesional