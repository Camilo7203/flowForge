# flowForge Agent — Contexto del Hackathon y Guía para Desarrollo Asistido por Código

## 1. Resumen ejecutivo

**flowForge Agent** es un proyecto personal para el hackathon de **Interfaces de Usuario Generativas**. La idea es construir un agente que ayude a una persona a cargar datos, entenderlos, limpiarlos, transformarlos y dejarlos listos para guardar en una base de datos.

El objetivo no es crear una plataforma de datos compleja, sino un **MVP funcional en pocas horas** que demuestre claramente el reto: una aplicación donde el agente no solo conversa, sino que **genera interfaces interactivas en tiempo de ejecución** para que el usuario pueda revisar, aprobar y ejecutar pasos de ETL.

La propuesta se enfoca en el flujo:

```text
Archivo de datos → Perfilamiento → Limpieza sugerida → Transformaciones → Vista previa → Esquema de base de datos → Exportación / persistencia
```

El valor diferencial frente a un chatbot tradicional es que el agente puede renderizar tablas, formularios, tarjetas de validación, gráficos de calidad de datos, selectores de columnas, mapeos de tipos y botones de aprobación según el estado real del dataset.

---

## 2. Contexto del reto

El hackathon está orientado a crear **interfaces agenciales**, es decir, aplicaciones donde un agente genera una interfaz interactiva en tiempo de ejecución. La misión principal es ir más allá de un chat común y construir algo que no pueda resolverse únicamente con mensajes de texto.

El reto exige demostrar una aplicación donde el agente sea capaz de producir una UI útil, contextual y accionable. Por eso, flowForge Agent debe evitar ser “un chatbot que responde sobre datos” y convertirse en una herramienta donde el usuario pueda interactuar con componentes generados dinámicamente.

La pregunta clave para validar la idea es:

> ¿Esto habría sido imposible o muy incómodo con una interfaz de chat tradicional?

Para flowForge Agent, la respuesta debe ser sí, porque limpiar datos requiere revisar tablas, confirmar cambios, mapear columnas, ver errores, comparar antes/después y aprobar acciones. Todo eso se entiende mejor con UI generada que con solo texto.

---

## 3. Idea del producto

### Nombre

**flowForge Agent**

### Pitch en una frase

**Un agente que convierte archivos desordenados en datos limpios, analizados y listos para guardar en una base de datos mediante interfaces generadas dinámicamente.**

### Descripción corta

flowForge Agent permite cargar un archivo CSV, Excel o JSON, analizar su estructura, detectar problemas de calidad, sugerir transformaciones y generar una salida lista para persistir en una base de datos. Durante el proceso, el agente genera interfaces interactivas como tablas de previsualización, tarjetas de problemas, formularios de mapeo, controles de transformación y una vista final del esquema recomendado.

---

## 4. Problema que resuelve

Muchas personas tienen datos en archivos planos o Excel, pero antes de guardarlos en una base de datos necesitan limpiarlos y estructurarlos. El problema es que este proceso suele requerir conocimiento técnico en Python, SQL, pandas, validación de datos y modelado básico.

Los dolores principales son:

- Archivos con columnas mal nombradas.
- Valores vacíos o inconsistentes.
- Fechas en diferentes formatos.
- Números guardados como texto.
- Duplicados.
- Columnas innecesarias.
- Falta de una estructura clara para base de datos.
- Dificultad para saber qué transformaciones aplicar.
- Dificultad para revisar el resultado antes de guardarlo.

flowForge Agent reduce esa fricción usando un agente que guía el proceso y genera la interfaz exacta para cada paso.

---

## 5. Usuario objetivo del MVP

El MVP está pensado para usuarios técnicos o semi técnicos que trabajan con datos, pero no quieren construir manualmente todo el pipeline de limpieza.

Ejemplos de usuarios:

- Analistas de datos junior.
- Estudiantes que trabajan con datasets.
- Emprendedores que reciben archivos Excel.
- Equipos pequeños que necesitan limpiar datos antes de cargarlos a una base de datos.
- Personas que hacen reportes y quieren estructurar información rápidamente.

Para el hackathon, el usuario objetivo puede resumirse así:

> Una persona que tiene un archivo CSV o Excel sucio y necesita dejarlo listo para guardar en una base de datos sin escribir código manualmente.

---

## 6. Alcance del MVP

El MVP debe ser pequeño, demostrable y enfocado en el flujo feliz. No se necesita construir una solución empresarial completa.

### El MVP sí debe hacer

1. Permitir cargar
2. Mostrar un perfil inicial del dataset.
3. Detectar y estructurar los datos. 
3. Detectar problemas básicos de calidad.
4. Sugerir transformaciones simples.
5. Permitir aprobar o rechazar transformaciones desde una UI generada.
6. Mostrar una vista previa del dataset limpio.
7. Proponer un esquema de tabla para base de datos.
8. Debe Exportar el archivo limpio en un formato CSV

### El MVP no debe hacer

- No debe manejar grandes volúmenes de datos.
- No debe tener autenticación compleja.
- No debe tener multiusuario.
- No debe tener procesamiento distribuido.
- No debe tener colas, workers ni arquitectura de microservicios.
- No debe soportar todos los formatos posibles.
- No debe crear un data warehouse completo.
- No debe implementar gobierno de datos avanzado.

---

## 7. Flujo principal del producto

### Paso 1: Cargar datos

El usuario carga un archivo CSV o Excel

La UI puede mostrar:

- Componente de carga de archivo.
- Nombre del archivo.
- Número de filas.
- Número de columnas.
- Vista previa de las primeras filas.

### Paso 2: Perfilamiento automático

El agente analiza el dataset y genera un resumen.

Debe detectar:

- Tipos de datos inferidos.
- Valores nulos por columna.
- Columnas con posibles fechas.
- Columnas numéricas guardadas como texto.
- Columnas categóricas.
- Duplicados.
- Posibles columnas identificadoras.

La UI puede mostrar:

- Tarjetas de resumen.
- Tabla de columnas.
- Indicadores de calidad.
- Alertas por columna.

### Paso 3: Recomendaciones de limpieza

El agente propone acciones de limpieza.

Ejemplos:

- Renombrar columnas a `snake_case`.
- Eliminar espacios al inicio y final.
- Convertir fechas a formato estándar.
- Convertir textos numéricos a número.
- Reemplazar valores vacíos.
- Eliminar duplicados.
- Normalizar categorías.

La UI puede mostrar:

- Lista de recomendaciones.
- Checkboxes para aprobar cada acción.
- Botones: `Aplicar`, `Omitir`, `Editar regla`.

### Paso 4: Aplicar transformaciones

El sistema aplica únicamente las transformaciones aprobadas por el usuario.

La UI puede mostrar:

- Estado de ejecución.
- Resumen de cambios aplicados.
- Comparación antes/después.
- Errores controlados si una transformación falla.

### Paso 5: Vista previa limpia

El usuario revisa el dataset resultante.

La UI puede mostrar:

- Tabla limpia.
- Conteo final de filas y columnas.
- Calidad antes/después.
- Mensaje del agente explicando los cambios.

### Paso 6: Vista del archivo limpio

El agente propone una estructura de archivo ya con los cambios de limpieza aplicados.

La UI puede mostrar:

- Nombre sugerido de archivo.
- Columnas.
- Tipos de dato.
- Campo primario sugerido.
- Botón para guardar o exportar.

### Paso 7: Persistencia o salida final

Para el MVP, se puede manejar de una forma:

1. Guardar en csv.

---

## 8. Por qué flowForge cumple el reto de UI generativa

flowForge Agent no es solo un chat porque el valor principal ocurre en las interfaces que el agente genera según el dataset.

Ejemplos de UI generada en tiempo de ejecución:

- Si hay muchas columnas con nulos, genera una tabla de tratamiento de nulos.
- Si detecta fechas, genera un selector de formato de fecha.
- Si detecta columnas categóricas, genera tarjetas para normalizar valores.
- Si detecta duplicados, genera una vista para revisar registros repetidos.
- Si el dataset está limpio, genera directamente el esquema de base de datos.
- Si faltan decisiones del usuario, genera formularios de confirmación.

Esto responde a la esencia del reto: el agente produce la interfaz necesaria para cada momento, en lugar de depender de pantallas predefinidas.

---

## 9. Stack recomendado para el MVP

### Stack base simple

| Componente | Recomendación | Motivo |
|---|---|---|
| Frontend | Next.js + React | Rápido para construir UI interactiva |
| UI del agente | CopilotKit | Facilita integrar copiloto en React |
| Comunicación agente-frontend | AG-UI | Permite eventos y componentes dinámicos entre agente y UI |
| Protocolo de UI generativa | A2UI o estructura propia inspirada en A2UI | Permite representar componentes generados por el agente |
| Backend | Python + FastAPI | Ideal para ETL y análisis de datos |
| Procesamiento de datos | pandas | Suficiente para CSV/Excel en MVP |
| Validación de datos | Pydantic | Contratos claros para requests/responses |
| Base de datos MVP | csv | Cero complejidad para demo local |
| LLM | OpenAI | Para razonar sobre transformaciones y generar explicación |

### Stack mínimo viable recomendado

Para no complicarse, la versión más práctica sería:

```text
Next.js + React + CopilotKit
FastAPI + pandas + csv
LLM API para razonamiento del agente
JSON Schema para describir componentes generados
```

---

## 10. Arquitectura simple del MVP

```text
[Usuario]
   |
   v
[Frontend Next.js]
   |-- Chat / Copilot UI
   |-- Renderizador de componentes dinámicos
   |-- Tabla de vista previa
   |-- Panel de recomendaciones
   |
   v
[FastAPI Backend]
   |-- Upload de archivo
   |-- Perfilamiento con pandas
   |-- Motor simple de transformaciones
   |-- Persistencia csv / mock
   |
   v
[csv]
```

### Módulos sugeridos

```text
flowForge-agent/
├── frontend/
│   ├── app/
│   ├── components/
│   │   ├── DataPreviewTable.tsx
│   │   ├── QualityCards.tsx
│   │   ├── TransformationChecklist.tsx
│   │   ├── SchemaPreview.tsx
│   │   └── AgentRenderer.tsx
│   └── lib/
│       └── api.ts
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── routers/
│   │   │   ├── upload.py
│   │   │   ├── profile.py
│   │   │   ├── transform.py
│   │   │   └── persist.py
│   │   ├── services/
│   │   │   ├── profiler.py
│   │   │   ├── cleaner.py
│   │   │   ├── schema_generator.py
│   │   │   └── db_writer.py
│   │   ├── models/
│   │   │   └── schemas.py
│   │   └── data/
│   │       └── flowForge.db
│   └── requirements.txt
│
├── README.md
└── .env.example
```

---

## 11. Diseño de agente

### Rol del agente

El agente debe actuar como un asistente de datos que analiza el archivo, explica problemas, propone cambios y genera interfaces para que el usuario tome decisiones.

### Responsabilidades

- Entender qué quiere hacer el usuario con el dataset.
- Pedir el archivo.
- Analizar estructura y calidad.
- Proponer transformaciones.
- Generar componentes de UI para aprobación.
- Ejecutar transformaciones aprobadas.
- Proponer esquema de base de datos.
- Preparar salida final.

### Límites del agente

- No debe aplicar cambios destructivos sin aprobación.
- No debe inventar datos faltantes sin aclararlo.
- No debe guardar información sin mostrar vista previa.
- No debe prometer soporte para archivos gigantes.
- No debe ocultar errores de calidad.

---

## 12. Componentes generativos clave

### 12.1 Data Preview Table

Muestra las primeras filas del dataset.

Debe incluir:

- Columnas detectadas.
- Filas de ejemplo.
- Tipos inferidos.
- Indicadores visuales de problemas.

### 12.2 Quality Summary Cards

Muestra métricas rápidas:

- Total de filas.
- Total de columnas.
- Porcentaje de valores nulos.
- Cantidad de duplicados.
- Columnas con problemas.

### 12.3 Transformation Checklist

Permite aprobar acciones:

- Renombrar columnas.
- Convertir tipos.
- Limpiar espacios.
- Eliminar duplicados.
- Normalizar valores.
- Eliminar columnas vacías.

### 12.4 Column Mapping Form

Permite ajustar:

- Nombre final de columna.
- Tipo de dato.
- Si se incluye o no en la tabla final.
- Si es clave primaria o campo obligatorio.

### 12.5 Schema Preview

Muestra:

- Tipos de dato.
- Nombre del archivo.
- Índices o clave primaria básica.

### 12.6 Save Result Panel

Muestra:

- Botón de descargar CSV limpio.
- Estado final del proceso.

---

## 13. Contrato simple para UI generativa

Para el MVP se puede usar un contrato JSON simple para que el backend/agente diga qué componente renderizar esto debe usar el protocolo A2UI de forma clara y demostrable.

Ejemplo:

```json
{
  "type": "transformation_checklist",
  "title": "Transformaciones recomendadas",
  "description": "El agente detectó 5 acciones útiles para limpiar el dataset.",
  "items": [
    {
      "id": "rename_columns",
      "label": "Renombrar columnas a snake_case",
      "risk": "low",
      "selected": true
    },
    {
      "id": "drop_duplicates",
      "label": "Eliminar 12 filas duplicadas",
      "risk": "medium",
      "selected": true
    }
  ],
  "actions": [
    {
      "label": "Aplicar seleccionadas",
      "event": "apply_transformations"
    },
    {
      "label": "Editar reglas",
      "event": "edit_transformations"
    }
  ]
}
```
---

## 14. Endpoints sugeridos

### Backend FastAPI

```text
POST /upload
Carga archivo CSV o Excel.

GET /datasets/{dataset_id}/preview
Devuelve primeras filas.

GET /datasets/{dataset_id}/profile
Devuelve perfil del dataset.

POST /datasets/{dataset_id}/recommendations
Genera recomendaciones de limpieza.

POST /datasets/{dataset_id}/transform
Aplica transformaciones aprobadas.

GET /datasets/{dataset_id}/schema
Genera esquema SQL sugerido.

POST /datasets/{dataset_id}/save
Guarda resultado en csv o simula persistencia.
```

---

## 15. Modelo de datos mínimo

### Tabla `datasets`

```text
id
file_name
original_rows
original_columns
cleaned_rows
cleaned_columns
status
created_at
```

### Tabla `dataset_columns`

```text
id
dataset_id
original_name
clean_name
inferred_type
final_type
nullable
include_in_output
```

### Tabla `transformation_logs`

```text
id
dataset_id
transformation_type
description
status
created_at
```

### Tabla final dinámica

Para el MVP puede llamarse:

```text
cleaned_<dataset_id>
```

O simplemente:

```text
cleaned_data
```

---

## 16. Ejemplo de dataset de demo

Crear un archivo `dirty_sales_data.csv` con problemas intencionales:

```csv
Customer Name, Purchase Date ,Amount,Category,Email
Ana Perez,01/02/2025,"1,200",Retail, ana@email.com
Carlos Ruiz,2025-02-03,900,retail,carlos@email.com
Ana Perez,01/02/2025,"1,200",Retail, ana@email.com
Maria Lopez,,750,Wholesale,maria@email.com
,03-05-2025,error,Retail,no-email
```

Problemas detectables:

- Columna con espacios: `Purchase Date `.
- Nombres de columnas no normalizados.
- Fechas en varios formatos.
- Monto numérico con coma.
- Valor `error` en columna numérica.
- Email inválido.
- Fila duplicada.
- Nombre vacío.
- Categorías con mayúsculas/minúsculas inconsistentes.

---

## 17. Demo esperada en 2 o 3 minutos

### Guion de demo

1. Mostrar pantalla inicial de flowForge Agent.
2. Cargar dataset sucio de ventas.
3. El agente genera una vista previa de datos.
4. El agente muestra tarjetas de calidad.
5. El agente genera una lista de transformaciones recomendadas.
6. El usuario aprueba transformaciones.
7. Se muestra comparación antes/después.
8. El agente genera el esquema de que forma quedara el CSV
9. El usuario guarda en csv.
10. Cierre: “esto no es un chatbot; es un agente que genera la interfaz necesaria para convertir datos sucios en datos listos para base de datos”.

### Frase de cierre para jurados

> flowForge Agent demuestra UI generativa porque la interfaz no está fija: cambia según los problemas reales del dataset. Si hay nulos, genera controles para nulos; si hay tipos incorrectos, genera mapeos; si ya está limpio, genera directamente la salida para base de datos.

---

## 18. Criterios de aceptación del MVP

El MVP se considera exitoso si:

- Permite cargar CSV .
- Muestra una vista previa del dataset.
- Calcula métricas básicas de calidad.
- Detecta al menos 4 tipos de problemas.
- Recomienda al menos 4 transformaciones.
- Permite aprobar transformaciones desde UI.
- Aplica transformaciones reales con pandas.
- Muestra datos limpios.
- Genera el csv final.
- Guarda el csv final .
- La demo se puede explicar en menos de 3 minutos.

---