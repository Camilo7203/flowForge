# CleanFlow - Data Cleaning Application

Aplicación web para limpieza y transformación de datos CSV.

## Requisitos

- Node.js 18+
- Python 3.12+
- [uv](https://docs.astral.sh/uv/) (gestor de paquetes Python)
- Clave API de OpenAI

## Instalación

```bash
npm install
```

Esto instalará las dependencias de Node.js y Python automáticamente.

## Configuración

1. Copia el archivo de ejemplo de variables de entorno:

```bash
cp .env.example .env
```

2. Edita `.env` y agrega tu clave de OpenAI:

```bash
OPENAI_API_KEY=tu-clave-api-aqui
```

## Ejecución

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Esto levantará:
- **Frontend**: http://localhost:3000
- **Agente**: http://localhost:8123

## Uso

1. Sube un archivo CSV
2. Haz clic en "Apply All Changes"
3. Descarga el archivo limpio con las transformaciones aplicadas

### Transformaciones automáticas

- Columnas en snake_case
- Textos en minúsculas
- Nombres propios capitalizados
- Números como valores numéricos (no strings)
- Emails normalizados
- Nombres vacíos → "no-name"
- Descuentos nulos → 0
- Filas con IDs nulos eliminadas