# Microservices System

Demo de microservicios Spring Boot (catálogo, inventario, ventas) con API Gateway OAuth2/JWT, auth server y frontend estático dockerizable.

## Inicio rápido

```bash
docker compose up --build
```

Servicios: frontend http://localhost:3000 · gateway http://localhost:8080 · auth http://localhost:9000.

## Token OAuth2 (client credentials)

```bash
curl -X POST http://localhost:9000/oauth2/token \
  -u gateway-client:gateway-secret \
  -d 'grant_type=client_credentials&scope=read'
```

## Credenciales demo

- admin / admin123
- user / user123

## Endpoints y roles

- GET `/api/catalogo/productos` · GET `/api/inventario/inventario` · GET `/api/ventas/ventas`
- Admin: POST/PUT/DELETE sobre `/api/catalogo/**`, `/api/inventario/**`, `/api/ventas/**`
