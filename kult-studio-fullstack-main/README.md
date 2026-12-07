# Kult Studio - Proyecto Full Stack

Aplicación web full stack desarrollada con **React (Vite)** en el frontend, **Spring Boot (Java)** en el backend y **MySQL** como base de datos.

## Requisitos y Configuración de Base de Datos

1. Importar o ejecutar el script `tienda SQL.sql` en MySQL (crea automáticamente la base de datos **`caso de estudio`** con sus tablas y datos iniciales).
2. Abrir el archivo `tienda backend/src/main/resources/application.properties` y configurar las credenciales de MySQL según su entorno local antes de compilar o ejecutar pruebas:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/caso%20de%20estudio?useSSL=false&serverTimezone=America/Bogota&allowPublicKeyRetrieval=true
   spring.datasource.username=root
   spring.datasource.password=TU_CONTRASEÑA_LOCAL
   ```
   *(Nota: Por defecto está configurado con el usuario `root` y contraseña vacía).*

## Ejecución del Proyecto

* **Backend:** Abrir `tienda backend` en NetBeans o ejecutar `./mvnw spring-boot:run` (corre en `http://localhost:8080`).
* **Frontend:** Entrar a la carpeta `kult-frontend-main (1)/kult-frontend-main`, instalar dependencias con `npm install` y ejecutar `npm run dev` (corre en `http://localhost:5173`).
