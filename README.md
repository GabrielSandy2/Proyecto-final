# Simulador Dinámico de Stock y Reserva de Combustible

Este proyecto es una aplicación web interactiva diseñada para simular el comportamiento matemático y el balance de inventario diario en una estación de servicio. Permite analizar escenarios de desabastecimiento, flujos estables e identificar el momento exacto en el que el inventario entra en un estado crítico u operativo de emergencia.

## 🚀 Características Principales

- **Control en Tiempo Real:** Manipulación de variables clave (Reserva Inicial, Consumo Diario, Reabastecimiento y Nivel Crítico) mediante deslizadores interactivos (`input[type="range"]`).
- **Dashboard de Métricas:** Visualización inmediata de los días de autonomía total, el volumen de la reserva final y el día exacto de la alerta crítica.
- **Gráfico Analítico de Tendencia Financiera:** Un motor gráfico interactivo desarrollado sobre HTML5 `<canvas>` que emula el comportamiento de las acciones de mercado, pintando en **verde** los días con superávit o estabilidad y en **rojo** las jornadas con tendencia al déficit.
- **Reporte Desglosado Día a Día:** Generación dinámica de tarjetas con scroll optimizado y estilos CSS condicionales para las alertas.
- **Casos de Estudio Integrados:** Panel de pruebas con datos recomendados oficiales para evaluar el modelo matemático al instante.

## 📁 Estructura del Proyecto

El proyecto está organizado de manera limpia y modular bajo la siguiente arquitectura de archivos:

```text
├── index.html               # Estructura HTML5 semántica de la aplicación
├── css/
│   └── estilos.css          # Paleta de colores, grillas y diseño responsivo
└── js/
    └── script.js            # Lógica matemática, control del DOM y motor gráfico Canvas