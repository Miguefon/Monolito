# Convivo - Monolito

Convivo es una aplicación de gestión residencial que permite a los vecinos de un conjunto residencial crear y visualizar comentarios con archivos adjuntos dirigidos al administrador del conjunto.

Esta versión corresponde a una implementación monolítica que integra el frontend y el backend en un mismo repositorio, desarrollada como ejercicio académico de arquitectura de software.

## Tecnologías utilizadas

- **Frontend:** Angular 20, Angular Material, TypeScript, SCSS
- **Backend:** Node.js, Express
- **Base de datos:** MongoDB Atlas con Mongoose
- **Autenticación:** JSON Web Tokens (JWT), bcryptjs
- **Archivos adjuntos:** Multer (almacenamiento local)
- **Otros:** Concurrently, Nodemon, Helmet, Morgan, CORS

## Requisitos previos

Tener instalado en tu máquina:

- Node.js v18 o superior
- npm v9 o superior
- Angular CLI v20

## Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/usuario/nombre-repositorio.git
```

2. Entra a la carpeta del proyecto:
```bash
cd src/main
```

3. Instala las dependencias:
```bash
npm install --legacy-peer-deps
```

4. Crea un archivo `.env` en la raíz con las siguientes variables:
PORT=3000
NODE_ENV=development
JWT_SECRET= un jwt secret
MONGODB_URI= uri de mongo creado para almacenar los datos

5. Crea la carpeta para los archivos adjuntos:
```bash
mkdir -p uploads/comentarios
```

## Cómo correr el proyecto

Para correr el frontend y el backend simultáneamente:

```bash
npm run dev:full
```

- **Backend:** http://localhost:3000
- **Frontend:** http://localhost:4200

## Funcionalidad implementada

Esta versión del monolito implementa la gestión de comentarios:

- Creación de comentarios con asunto, descripción y usuario ligado opcional
- Adjuntar archivos al comentario (imágenes, videos, PDFs, documentos) con un máximo de 5 archivos de hasta 20MB cada uno
- Visualización de comentarios propios con sus archivos adjuntos
- Autenticación mediante JWT para proteger los endpoints

## Estructura del proyecto
src/main/
├── app/
│   ├── application/
│   │   ├── service/          # Servicios del backend
│   │   └── servicesFront/    # Servicios del frontend
│   ├── domain/
│   │   ├── model/            # Modelos de Mongoose y modelos TypeScript
│   │   └── rules/            # Reglas de negocio
│   ├── infrastructure/
│   │   ├── config/           # Configuración de MongoDB
│   │   └── Persistence/      # Controladores del backend
│   └── presentation/
│       ├── pages/            # Componentes de Angular
│       └── routes/           # Rutas del backend
├── uploads/
│   └── comentarios/          # Archivos adjuntos almacenados localmente
├── .env
├── angular.json
├── package.json
└── server.js