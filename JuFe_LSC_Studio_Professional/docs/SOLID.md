# Aplicación de principios SOLID

- **S — Responsabilidad única:** `SpeechService` solo gestiona reconocimiento de voz; `ExportService` exporta; los repositorios persisten; `AvatarAnimator` anima; `DOMView` actualiza la interfaz.
- **O — Abierto/cerrado:** nuevas señas se agregan al catálogo (`SignCatalogRepository`) sin reescribir el motor de animación. Nuevos formatos de exportación pueden añadirse como servicios separados.
- **L — Sustitución de Liskov:** los componentes se consumen mediante contratos simples (métodos `find`, `getAll`, `save`, `start`, `stop`); implementaciones alternativas pueden respetarlos sin cambiar al controlador.
- **I — Segregación de interfaces:** cada clase expone una API pequeña y específica; el controlador recibe dependencias concretas separadas en lugar de una interfaz gigante.
- **D — Inversión de dependencias:** `AppController` recibe sus dependencias en el constructor; no crea directamente repositorios ni servicios. `main.js` es el punto de composición.

Para una evolución mayor, se recomienda definir interfaces JSDoc/TypeScript y pruebas automatizadas para contratos de repositorio, catálogo y servicios.
