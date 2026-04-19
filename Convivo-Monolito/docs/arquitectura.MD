# Razón Arquitectura Monolítica
En este documento se explica la razón de existencia de este repositorio en arquitectura monolítica, y su contenido separado en carpetas, cada uno con componentes de back y front, además de otros arhivos importantes para su correcta documentación.

## Monolito
Este archivo es un monolito porque tanto el back como el front, y toda la lógica de programación de proyecto esta almacenado y corre en un solo repositorio de manera paralela. Cuenta con los archivos .js del backend, y el html y .ts de la interfaz del front, asi como sus paquetes que permiten correr todo.

# Estructura de carpetas
## application
En esta carpeta tenemos los servicios que permiten hacer llamadas http el back desde el front, y los servicios del back que validan cosas como la autenticación con jwt, y el servicio de rol para validar cada función a cada rol (vecino/administrador)

## domain
En esta carpeta se almacenan los modelos y, aunque no tengamos, reglas de negocio. Aqui tenemos los modelos dto del front que reflejan los schemas de Mongoose del back, también almacenados en esta carpeta. Esta carpeta de dominio sirve para fijar el comportamiento de las entidades de nuestra aplicación, y también para integrar las posibles reglas de negocio existentes.

## infrastructure
En esta carpeta almacenamos la implementación técnica que conecta el dominio con servicios externos y expone la API del backend, incluyendo archivos de configuración de servicios externos y controladores del back que crean las funciones del API del backend. Aqui tenemos almacenado eso mismo: Los controladores de autorización, con métodos el login, usuario, para conseguirlos, y comentarios, para la creación y visualización. También almacenamos los archivos de configuración de los servicios externos que necesitemos. Tenemos la conexión a Mongo con Mongoose, con la URI de Mongo, y la configuración de Multer que nos permite hacer upload de archivos a una carpeta que las almacena.

## presentation
En esta carpeta almacenamos los componentes del front de Angular que muestran cosas por medio de html, y las rutas de los métodos API del backend. Tenemos la página de login, el menú de vecino, y el componente de comentarios: visualización de comentarios, archivos y la interfaz de creación. Tenemos también las rutas de los métodos del back, de Usuario, Comentario, y Autenticación.

## otros archivos/carpetas importantes
package.json: Tenemos los paquetes, tanto de front como back, como bycrpyt, material, etc.
server.js: archivo central del back, donde indica las rutas y controladores de los métodos del back.
.env: variables secretas como el URI de Mongo, y el jwt secret.
uploads: carpeta creada para guardar los archivos que se suban con Multer.
README: Indica la creación del proyecto, como guardarlo y correrlo.
docs: carpeta que guarda este archivo y la carpeta de diagramas, que explica la arquitectura del proyecto y los diagramas de caso de uso de la funcionalidad.