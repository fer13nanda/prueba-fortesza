# Prueba Automatizada - Fortesza

Este proyecto contiene una prueba E2E automatizada utilizando Cypress,
orientada a validar el flujo de un inversionista.

## Tecnologías
- Cypress
- JavaScript
- Compatible con proyectos Angular

## Casos cubiertos
- Acceso a la página de registro (staging)
- Validación básica de navegación
- Prueba de control en sitio estable (example.cypress.io)

##  Consideraciones del entorno
El ambiente https://staging.fortesza.com presenta intermitencias o
comportamientos que afectan la ejecución automática (redirecciones,
bloqueos o respuestas no esperadas).

Por esta razón, los flujos completos de registro/login pueden fallar
por causas externas a la automatización.

##  Ejecución de pruebas

```bash
npm install
npx cypress open

