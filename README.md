## Introducción

Propuesta de estructura de proyecto con una organización de las pruebas por tipo, configuración de ambientes y peticiones enviadas en batch

## Estructura del proyecto

```
├── config/
│   └── environments.js    # Configuración de ambientes y umbrales
├── tests/
│   ├── data/
│   │   └── endpoints.json # Endpoints de las pruebas
│   ├── services/
│   │   └── ejemplo.js     # Pruebas dedicadas a servicios, incluye escenarios de prueba
│   ├── utils/
│   │   └── batch.js      # Consultas batch
│   ├──                   # 
├── index.js              # Archivo "entrypoint" (ver package.json)
└── package.json          # Scripts y dependencias del proyecto
```

Este proyecto se instala y ejecuta usando node.js, entonces hay que instalar k6 como una dependencia de proyecto. 
Hasta el momento se cuenta con las siguientes configuraciones:

```bash
# Crear archivo de logs en blanco
touch responses.log
# Ejecutar prueba contra el micro servicio parking_io
k6 run tests/services/minipark.js -e WAIT_FROM=10 -e WAIT_UNTIL=15 --http-debug=full 2> responses.log
# Estos comandos se ejecutan a través de npm, solamente es necesario ejecutar
npm test
# Siendo "test" intercambiable por cualquier script configurado en el archivo package.json
```

## Configuración de ambientes

Las pruebas se pueden ejecutar contra distintos ambientes configurando la variable ENVIRONMENT:

```bash
ENVIRONMENT=development k6 run tests/services/minipark.js
```

En este proyecto se cuenta con los ambientes:
- development (por defecto)

## Umbrales

Cada tipo de prueba mide los siguientes umbrales (thresholds):
- Tiempo de respuesta
- Tasa de éxito
- Tasa de errores
- Duración de la iteración

La configuración de estas métricas se encuentra en `config/environments.js` o en las pruebas incluidas en `tests/services/ejemplo.js`.
