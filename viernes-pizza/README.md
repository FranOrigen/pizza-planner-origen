# Viernes de Pizza 🍕

Aplicación monorepo para gestionar eventos "Viernes de Pizza".

## Estructura
- `backend/`: Python FastAPI
- `frontend/`: Angular 18+

## Requisitos Previos
- Python 3.8+
- Node.js 18+
- Angular CLI (`npm install -g @angular/cli`)

## Instalación y Ejecución (Setup Rápido)

### 1. Backend
En una terminal:
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
El backend correrá en `http://localhost:8000`.
Los datos iniciales (admin/user y eventos) se crearán automáticamente al iniciar.

### 2. Frontend
En otra terminal:
```bash
cd frontend
npm install
ng serve
```
El frontend correrá en `http://localhost:4200`.

## Credenciales de Prueba
- **Admin**: `admin` / `admin123`
- **Usuario**: `user` / `user123`

## Funcionalidades
- Login/Logout
- Listado de eventos
- Detalle de evento con participantes y propuestas
- Registro a evento (elegir pizza y actividad)
- Añadir propuestas
- Crear evento (Solo Admin)
