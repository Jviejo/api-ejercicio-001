# API Ejercicio Express - Sum Endpoint

Una API REST construida con Express.js y TypeScript que proporciona un endpoint para sumar dos números.

## Características

- ✅ Express.js con TypeScript
- ✅ Testing completo con Jest y Supertest
- ✅ Validación de parámetros
- ✅ Manejo de errores
- ✅ CORS habilitado
- ✅ Endpoints GET y POST para suma
- ✅ Health check endpoint
- ✅ ESLint para linting de código
- ✅ Prettier para formateo de código
- ✅ Configuración de calidad de código

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Compilar TypeScript:
```bash
npm run build
```

## Uso

### Desarrollo
```bash
npm run dev
```

### Producción
```bash
npm start
```

### Testing
```bash
npm test
```

### Testing en modo watch
```bash
npm run test:watch
```

## Endpoints

### GET /api/sum
Suma dos números usando query parameters.

**Ejemplo:**
```bash
curl "http://localhost:3002/api/sum?a=5&b=3"
```

**Respuesta:**
```json
{
  "result": 8,
  "a": 5,
  "b": 3
}
```

### POST /api/sum
Suma dos números usando JSON en el body.

**Ejemplo:**
```bash
curl -X POST http://localhost:3002/api/sum \
  -H "Content-Type: application/json" \
  -d '{"a": 5, "b": 3}'
```

**Respuesta:**
```json
{
  "result": 8,
  "a": 5,
  "b": 3
}
```

### GET /health
Health check endpoint.

**Ejemplo:**
```bash
curl http://localhost:3002/health
```

**Respuesta:**
```json
{
  "status": "OK",
  "message": "API is running"
}
```

## Validaciones

- Ambos parámetros `a` y `b` son requeridos
- Los parámetros deben ser números válidos
- Manejo de errores para parámetros faltantes o inválidos

## Estructura del Proyecto

```
├── src/
│   ├── index.ts              # Punto de entrada de la aplicación
│   ├── routes/
│   │   ├── sum.ts           # Lógica del endpoint de suma
│   │   └── __tests__/
│   │       └── sum.test.ts  # Tests del endpoint
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md
```

## Scripts Disponibles

- `npm run build` - Compila TypeScript a JavaScript
- `npm start` - Ejecuta la aplicación en producción
- `npm run dev` - Ejecuta la aplicación en modo desarrollo
- `npm test` - Ejecuta los tests
- `npm run test:watch` - Ejecuta los tests en modo watch
- `npm run lint` - Ejecuta ESLint para verificar el código
- `npm run lint:fix` - Ejecuta ESLint y corrige errores automáticamente
- `npm run format` - Formatea el código con Prettier
- `npm run format:check` - Verifica el formato del código con Prettier

## Tecnologías Utilizadas

- **Express.js** - Framework web
- **TypeScript** - Superset de JavaScript con tipado estático
- **Jest** - Framework de testing
- **Supertest** - Librería para testing de APIs
- **CORS** - Middleware para Cross-Origin Resource Sharing
- **ESLint** - Linter para JavaScript/TypeScript
- **Prettier** - Formateador de código
- **@typescript-eslint** - Plugin de ESLint para TypeScript
