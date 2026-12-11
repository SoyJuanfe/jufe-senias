# JuFe LSC Studio — edición profesional

Aplicación web educativa para explorar vocabulario y secuencias visuales relacionadas con la Lengua de Señas Colombiana. Construida con HTML5, CSS3 y JavaScript ES Modules, sin framework ni backend obligatorio.

## Ejecutar

1. Descomprime el proyecto.
2. Abre la carpeta en Visual Studio Code.
3. Ejecuta `index.html` con Live Server (recomendado) o cualquier servidor estático.
4. Usa Chrome o Edge y concede permiso de micrófono para dictado por voz.

> No se recomienda abrir directamente con `file://`: los módulos ES y el micrófono pueden estar restringidos por el navegador.

## Estructura por capas (inspirada en Taller 2)

```text
JuFe_LSC_Studio_Professional/
├── index.html
├── style.css
├── assets/
│   └── jufe-android.png
├── src/
│   ├── main.js
│   ├── model/
│   │   ├── Sign.js
│   │   └── PracticeSession.js
│   ├── repository/
│   │   ├── SignCatalogRepository.js
│   │   ├── SessionRepository.js
│   │   └── FavoritesRepository.js
│   ├── service/
│   │   ├── InterpreterService.js
│   │   ├── SpeechService.js
│   │   └── ExportService.js
│   ├── controller/
│   │   └── AppController.js
│   └── ui/
│       ├── DOMView.js
│       └── AvatarAnimator.js
└── docs/
    ├── ARCHITECTURE.md
    ├── SOLID.md
    └── LIMITATIONS.md
```

## Funciones

- Personaje ilustrado JuFe con articulación SVG y animación de reposo.
- Entrada manual y dictado por voz en español de Colombia.
- Biblioteca de demostración: HOLA, BUENOS DÍAS y GRACIAS.
- Deletreo visual A–Z y Ñ para texto sin entrada léxica disponible.
- Secuencia por frase, control de velocidad, pausa, continuar, siguiente y detener con Escape.
- Historial local, favoritos, carga de prácticas, exportación TXT y CSV.
- Modo concentración, tema claro/oscuro y atajos de teclado.
- Diseño adaptable a escritorio y móvil.

## Atajos

- `Ctrl + Enter`: interpretar texto.
- `Escape`: detener la animación.
- `Ctrl + S`: guardar práctica.

## Importante sobre la precisión LSC

Las animaciones que vienen en este prototipo son trayectorias ilustrativas del personaje y NO deben presentarse como traducciones correctas ni como alfabeto dactilológico LSC validado. La fuente INSOR se identifica como referencia léxica, pero la animación no es captura de movimiento oficial. La validación requiere datos de señantes, revisión de orientación/configuración de manos, ubicación, movimiento, expresión facial y gramática por personas sordas y especialistas LSC.
