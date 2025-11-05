# Calculadora React (Vite)

## Requisitos
- Node 18+
- npm
- Docker (opcional)

## Instalar y ejecutar
```bash
git clone <repo>
cd calculadora-react-vite
npm ci
npm run dev
# abrir http://localhost:5173
```

## Ejecutar pruebas
```bash
npm test
```

## Docker
```bash
docker build -t calculadora-react .
docker run -p 8080:80 calculadora-react
# visitar http://localhost:8080
```

## Despliegue sugerido
Usar Render o Railway, Build: `npm run build`, Publish dir: `dist`.
