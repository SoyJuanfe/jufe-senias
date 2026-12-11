# Arquitectura por capas

El proyecto adopta la organización del Taller 2 (modelo, persistencia/repositorios, servicios e interfaz) y la adapta a programación web con módulos JavaScript.

```mermaid
flowchart TB
  UI[Interfaz: DOMView + AvatarAnimator]
  C[Controlador: AppController]
  S[Servicios: InterpreterService, SpeechService, ExportService]
  R[Repositorios: SignCatalogRepository, SessionRepository, FavoritesRepository]
  M[Modelo: Sign, PracticeSession]
  UI --> C
  C --> S
  C --> R
  S --> R
  S --> M
  R --> M
```

- **Modelo:** representa conceptos del dominio, sin depender del DOM.
- **Repositorios:** encapsulan catálogo y almacenamiento local.
- **Servicios:** concentran casos de uso (resolver secuencia, dictar, exportar).
- **Controlador:** coordina eventos de usuario y casos de uso.
- **UI:** renderiza datos y anima el personaje; no contiene reglas del catálogo.

La persistencia usa `localStorage`, por lo que los datos quedan en el navegador y no se sincronizan entre dispositivos.
