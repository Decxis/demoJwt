// index.js
const jwt = require("jsonwebtoken");
const readline = require("readline");

// Datos a incluir en el JWT
const payload = {
  carnet: "1990-20-11133",
  nombre: "Kevin Bin",
  curso: "Seguridad",
  seccion: "A"
};

// Claves secretas
const SECRET_KEY = "UMg2023"; 
const WRONG_SECRET_KEY = "mug324"; 

let token = null; // variable para guardar el JWT

// Configurar readline
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Mostrar menú
function mostrarMenu() {
  console.log("\n=== MENÚ JWT ===");
  console.log("1. Generar token (expira en 1m)");
  console.log("2. Validar con clave correcta");
  console.log("3. Validar con clave incorrecta");
  console.log("4. Salir");

  rl.question("Seleccione una opción: ", (opcion) => {
    switch (opcion) {
      case "1":
        generarToken();
        break;
      case "2":
        validarConClaveCorrecta();
        break;
      case "3":
        validarConClaveIncorrecta();
        break;
      case "4":
        console.log("Saliendo...");
        rl.close();
        return;
      default:
        console.log("Opción no válida.");
    }
    setTimeout(mostrarMenu, 1000); // volver a mostrar menú
  });
}

function generarToken() {
  token = jwt.sign(payload, SECRET_KEY, { expiresIn: "1m" });
  console.log("\n=== Token generado ===");
  console.log(token);
}

function validarConClaveCorrecta() {
  if (!token) return console.log("Primero debe generar un token (opción 1).");
  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    console.log("\n=== Validación con clave correcta ===");
    console.log(decoded);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

function validarConClaveIncorrecta() {
  if (!token) return console.log("Primero debe generar un token (opción 1).");
  try {
    const decodedWrong = jwt.verify(token, WRONG_SECRET_KEY);
    console.log("\n=== Validación con clave incorrecta ===");
    console.log(decodedWrong);
  } catch (err) {
    console.error("\n=== Validación con clave incorrecta ===");
    console.error("Error:", err.message);
  }
}

// Iniciar menú
mostrarMenu();
