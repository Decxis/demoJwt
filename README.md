# Demo JWT

Esta es una aplicación de demostración para entender el funcionamiento de JSON Web Tokens (JWT) en Node.js.

## Descripción

Esta aplicación de consola permite:

1. Generar tokens JWT con información de un estudiante
2. Validar tokens con la clave correcta
3. Intentar validar tokens con una clave incorrecta para demostrar el mecanismo de seguridad

## Características

- Generación de tokens JWT con expiración de 1 minuto
- Validación de tokens con clave correcta
- Demostración de error al validar con clave incorrecta
- Interfaz de consola interactiva

## Instalación

```bash
# Clonar el repositorio
git clone https://github.com/Decxis/demoJwt.git

# Navegar al directorio del proyecto
cd demoJwt

# Instalar dependencias
npm install
```

## Uso

Para ejecutar la aplicación:

```bash
node index.js
```

Se mostrará un menú con las siguientes opciones:

1. **Generar token**: Crea un nuevo JWT con los datos del estudiante
2. **Validar con clave correcta**: Verifica el token con la clave secreta correcta
3. **Validar con clave incorrecta**: Intenta verificar el token con una clave incorrecta
4. **Salir**: Termina la aplicación

## Estructura del Proyecto

- `index.js`: Archivo principal con toda la lógica de la aplicación
- `package.json`: Configuración del proyecto y dependencias

## Dependencias

- [jsonwebtoken](https://www.npmjs.com/package/jsonwebtoken): ^9.0.2 - Biblioteca para generar y verificar JWT

## Conceptos Demostrados

- Creación de tokens JWT con payload personalizado
- Verificación de tokens con clave secreta
- Manejo de errores en la verificación
- Expiración de tokens

## Autor

Kevin Bin

## Licencia

ISC