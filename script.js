/* =========================
   FIREBASE
========================= */

import { initializeApp }

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {

  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

/* =========================
   CONFIG FIREBASE
========================= */

const firebaseConfig = {

  apiKey:
  "AIzaSyB9ucz93jItnLXXjgSiw1P-7IjZQL-NRkA",

  authDomain:
  "educonduct-2c72b.firebaseapp.com",

  projectId:
  "educonduct-2c72b",

  storageBucket:
  "educonduct-2c72b.firebasestorage.app",

  messagingSenderId:
  "961557121204",

  appId:
  "1:961557121204:web:59de973ac14ce7e60f6fe1"

};

/* =========================
   INICIAR FIREBASE
========================= */

const app =
initializeApp(firebaseConfig);

const db =
getFirestore(app);

/* =========================
   USUARIO ACTUAL
========================= */

let usuarioActual = "";

/* =========================
   USUARIOS
========================= */

const usuarios = [

{
  usuario:"heidi",
  nombre:"Heidi Umaña",
  clave:"cecen13261"
},

{
  usuario:"rosmery",
  nombre:"Rosmery Guevara",
  clave:"cecen13261"
},

{
  usuario:"norma",
  nombre:"Norma Guzmán",
  clave:"cecen13261"
},

{
  usuario:"mirna",
  nombre:"Mirna Cruz",
  clave:"cecen13261"
},

{
  usuario:"leida",
  nombre:"Leida Flores",
  clave:"cecen13261"
},

{
  usuario:"luz",
  nombre:"Luz González",
  clave:"cecen13261"
},

{
  usuario:"marta",
  nombre:"Marta Guevara",
  clave:"cecen13261"
},

{
  usuario:"elder",
  nombre:"Elder Castillo",
  clave:"cecen13261"
},

{
  usuario:"osmin",
  nombre:"Osmin Hernández",
  clave:"cecen13261"
},

{
  usuario:"patricia",
  nombre:"Patricia Sánchez",
  clave:"cecen13261"
}

];

/* =========================
   LOGIN
========================= */

const formLogin =

document.getElementById(
"formLogin"
);

const loginContainer =

document.getElementById(
"loginContainer"
);

const sistema =

document.getElementById(
"sistema"
);

sistema.style.display =
"none";

formLogin.addEventListener(

"submit",

function(e){

  e.preventDefault();

  const usuario =

  document.getElementById(
  "usuario"
  )
  .value
  .trim()
  .toLowerCase();

  const clave =

  document.getElementById(
  "clave"
  )
  .value
  .trim();

  const acceso =

  usuarios.find(
  u =>

  u.usuario === usuario

  &&

  u.clave === clave
  );

  if(acceso){

    usuarioActual =
    acceso.nombre;

    loginContainer.style.display =
    "none";

    sistema.style.display =
    "block";

  }

  else{

    alert(
    "Usuario o contraseña incorrectos"
    );

  }

});
/* =========================
   LISTA ESCOLAR
========================= */

let estudiantes = [

/* =========================
   4°
========================= */

{ id:1, nombre:"MATEO GAMALIEL AMAYA GUEVARA", grado:"4°" },
{ id:2, nombre:"DANIELA NICOLLE BATRES ARGUETA", grado:"4°" },
{ id:3, nombre:"GABRIELA MICHELLE FLORES PORTILLO", grado:"4°" },
{ id:4, nombre:"JONATHAN ANTONIO GARCIA VENTURA", grado:"4°" },
{ id:5, nombre:"ESPERANZA ISABEL GÓMEZ GÓMEZ", grado:"4°" },
{ id:6, nombre:"OLMER ESAU GONZALEZ NOLASCO", grado:"4°" },
{ id:7, nombre:"JOSE DARIEL GONZALEZ PAZ", grado:"4°" },
{ id:8, nombre:"OBED ISAI GRANADOS BENÍTEZ", grado:"4°" },
{ id:9, nombre:"ALISSON VALENTINA HENRIQUEZ LUNA", grado:"4°" },
{ id:10, nombre:"GENESIS JOHANA LUNA LUNA", grado:"4°" },
{ id:11, nombre:"CARLOS IBRAHIM MARQUEZ SION", grado:"4°" },
{ id:12, nombre:"MARIO ISAAC MARQUEZ SION", grado:"4°" },
{ id:13, nombre:"DEYLIN MARICELA MENDOZA CRUZ", grado:"4°" },
{ id:14, nombre:"JOSNERY LIZBETH PAZ AREVALO", grado:"4°" },
{ id:15, nombre:"OLIVER ADRIAN PAZ AREVALO", grado:"4°" },
{ id:16, nombre:"JOSEPH JEREMY RAMIREZ LUNA", grado:"4°" },
{ id:17, nombre:"ANTHONY ROBERTO ROMERO MATA", grado:"4°" },

/* =========================
   5°
========================= */

{ id:18, nombre:"DAYANA MAYDELI GARCIA GARCIA", grado:"5°" },
{ id:19, nombre:"HENRY ISAIAS GONZALEZ MORALES", grado:"5°" },
{ id:20, nombre:"JOSE LUIS GONZALEZ VIGIL", grado:"5°" },
{ id:21, nombre:"ESTEFANY ANGELY HERNANDEZ ERAZO", grado:"5°" },
{ id:22, nombre:"YARITZA MARISOL HERNANDEZ NOLASCO", grado:"5°" },
{ id:23, nombre:"DYLAN ARIEL LUNA SORTO", grado:"5°" },
{ id:24, nombre:"LEYDI VERÓNICA MARQUEZ LOPEZ", grado:"5°" },
{ id:25, nombre:"NAROBY GISSEL MARQUEZ UMAÑA", grado:"5°" },
{ id:26, nombre:"ESTELA MARELI ORTIZ RIVERA", grado:"5°" },
{ id:27, nombre:"FERNANDO OSAEL PEREZ ARGUETA", grado:"5°" },
{ id:28, nombre:"YUVISNEY ALDAIR RIVAS MARTINEZ", grado:"5°" },
{ id:29, nombre:"EMERSON STEVEN RIVAS SION", grado:"5°" },
{ id:30, nombre:"NALLELY ELIZABETH ROMERO ALVARENGA", grado:"5°" },
{ id:31, nombre:"MAURICIO ABISAI SALAMANCA DIAZ", grado:"5°" },
{ id:32, nombre:"MARIELA ROCIO ZELAYA MARTINEZ", grado:"5°" },

/* =========================
   6°
========================= */

{ id:33, nombre:"JUSTIN FARID AMAYA GONZALEZ", grado:"6°" },
{ id:34, nombre:"KELYN LISBETH BENITEZ VIGIL", grado:"6°" },
{ id:35, nombre:"ESNEY DARIO GOMEZ DIAZ", grado:"6°" },
{ id:36, nombre:"BRANDON STEVEN GOMEZ RIVERA", grado:"6°" },
{ id:37, nombre:"JEFERSON LEONEL GÓMEZ LUNA", grado:"6°" },
{ id:38, nombre:"DAYRIN DANIELA GRANADOS BENITEZ", grado:"6°" },
{ id:39, nombre:"ANTONY ABILIO HERNANDEZ GONZALEZ", grado:"6°" },
{ id:40, nombre:"OSCAR ENRIQUE HERNÁNDEZ SANTIAGO", grado:"6°" },
{ id:41, nombre:"KAMILA ESTEFANIA SORTO SANCHEZ", grado:"6°" },
{ id:42, nombre:"WALTER EDMILSON VASQUEZ ROMERO", grado:"6°" },

/* =========================
   7°
========================= */

{ id:43, nombre:"CRISTOPHER EDILBERTO AMAYA GUEVARA", grado:"7°" },
{ id:44, nombre:"JUAN CARLOS ARGUETA GOMEZ", grado:"7°" },
{ id:45, nombre:"KAREN JAZMINE ESCOBAR FUENTES", grado:"7°" },
{ id:46, nombre:"ONÁN EZEQUIEL FLORES LUNA", grado:"7°" },
{ id:47, nombre:"MILEIDY ELIZABETH GARCIA GOMEZ", grado:"7°" },
{ id:48, nombre:"JORDAN STEPHEN GARCÍA LÓPEZ", grado:"7°" },
{ id:49, nombre:"YENIFER LISBETH GONZALEZ NOLASCO", grado:"7°" },
{ id:50, nombre:"NELSON NOE GUEVARA HERNÁNDEZ", grado:"7°" },
{ id:51, nombre:"MELQUI JOSUE HERNANDEZ PEREZ", grado:"7°" },
{ id:52, nombre:"OCWIN GABRIEL ORTIZ VELASQUEZ", grado:"7°" },
{ id:53, nombre:"IRVING ALEXIS PÉREZ MARTÍNEZ", grado:"7°" },
{ id:54, nombre:"IRVIN ENOC RAMIREZ GARCIA", grado:"7°" },
{ id:55, nombre:"DIANA MARICELA REYES CORTEZ", grado:"7°" },
{ id:56, nombre:"WILFREDO GEOVANY SORTO SÁNCHEZ", grado:"7°" },
{ id:57, nombre:"BEILIN LISSETH UMAÑA ARRIAZA", grado:"7°" },

/* =========================
   8°
========================= */

{ id:58, nombre:"ALEXIS GUSTAVO ARÉVALO REYES", grado:"8°" },
{ id:59, nombre:"CRISTIAN ALEXANDER ARGUETA DURÁN", grado:"8°" },
{ id:60, nombre:"JUAN DAVID ARGUETA GONZÁLEZ", grado:"8°" },
{ id:61, nombre:"DAVID ELISEO ARGUETA VENTURA", grado:"8°" },
{ id:62, nombre:"DERLIN OSAEL DIAZ GOMEZ", grado:"8°" },
{ id:63, nombre:"STIVEN JAHIR DIAZ MENDEZ", grado:"8°" },
{ id:64, nombre:"GUSTAVO EDENILSON GOMEZ SARAVIA", grado:"8°" },
{ id:65, nombre:"SAIRA SAFIRA GÓMEZ DIAZ", grado:"8°" },
{ id:66, nombre:"DERIS ANTONIO GÓMEZ FERNÁNDEZ", grado:"8°" },
{ id:67, nombre:"DOUGLAS EDILBERTO GÓMEZ MÁRQUEZ", grado:"8°" },
{ id:68, nombre:"KENDY ISABEL GONZALEZ VIGIL", grado:"8°" },
{ id:69, nombre:"DIEGO BENJAMIN HERNÁNDEZ CHICA", grado:"8°" },
{ id:70, nombre:"VICTOR ANTHONY LOPEZ RUIZ", grado:"8°" },
{ id:71, nombre:"EVER DANIEL MÁRQUEZ AMAYA", grado:"8°" },
{ id:72, nombre:"FELIPE ISMAEL MENDOZA CRUZ", grado:"8°" },
{ id:73, nombre:"HELEN BRISEYDA ORTIZ VELASQUEZ", grado:"8°" },
{ id:74, nombre:"EMILY TATIANA RAMOS FLORES", grado:"8°" },
{ id:75, nombre:"DAYANA MARISOL ROMERO FLORES", grado:"8°" },
{ id:76, nombre:"ASHLEY ADIBEY VELASQUEZ MÁRQUEZ", grado:"8°" },

/* =========================
   9°
========================= */

{ id:77, nombre:"DALWIN MOISES GÓMEZ GÓMEZ", grado:"9°" },
{ id:78, nombre:"HENRY DAVID ARANA SANDOVAL", grado:"9°" },
{ id:79, nombre:"EVER ALEXANDER GÓMEZ HERNÁNDEZ", grado:"9°" },
{ id:80, nombre:"ALISSON MELISA GONZALEZ GOMEZ", grado:"9°" },
{ id:81, nombre:"TATIANA DENISSE GUEVARA MELÉNDEZ", grado:"9°" },
{ id:82, nombre:"IZHAR ELIEL PÉREZ GRANADOS", grado:"9°" },
{ id:83, nombre:"KIMBERLY AZUCENA RAMÍREZ LUNA", grado:"9°" },
{ id:84, nombre:"VICTOR MANUEL SORTO GUEVARA", grado:"9°" },
{ id:85, nombre:"NAYELI ESTEFANI SORTO ORELLANA", grado:"9°" }

];

/* =========================
   HISTORIAL
========================= */

let historial = [];

/* =========================
   CARGAR HISTORIAL
========================= */

async function cargarHistorial(){

  historial = [];

  const querySnapshot =

  await getDocs(
    collection(db,"historial")
  );

  querySnapshot.forEach(
  function(docu){

    historial.push({

      firebaseId:
      docu.id,

      ...docu.data()

    });

  });

}
/* =========================
   DASHBOARD
========================= */

const totalEstudiantes =

document.getElementById(
"totalEstudiantes"
);

const totalDemeritos =

document.getElementById(
"totalDemeritos"
);

const totalReconocimientos =

document.getElementById(
"totalReconocimientos"
);

const totalCriticos =

document.getElementById(
"totalCriticos"
);

/* =========================
   ACTUALIZAR DASHBOARD
========================= */

function actualizarDashboard(){

  totalEstudiantes.textContent =
  estudiantes.length;

  let demeritos = 0;

  let reconocimientos = 0;

  let criticos = 0;

  historial.forEach(function(item){

    if(
      item.tipo ===
      "demerito"
    ){

      demeritos++;

    }

    if(
      item.tipo ===
      "reconocimiento"
    ){

      reconocimientos++;

    }

  });

  estudiantes.forEach(function(estudiante){

    let demeritosAlumno = 0;

    let redencionesAlumno = 0;

    historial.forEach(function(item){

      if(
        item.estudianteId ===
        estudiante.id
      ){

        if(
          item.tipo ===
          "demerito"
        ){

          demeritosAlumno++;

        }

        if(
          item.tipo ===
          "redencion"
        ){

          redencionesAlumno++;

        }

      }

    });

    const total =

    demeritosAlumno
    -
    redencionesAlumno;

    if(total >= 15){

      criticos++;

    }

  });

  totalDemeritos.textContent =
  demeritos;

  totalReconocimientos.textContent =
  reconocimientos;

  totalCriticos.textContent =
  criticos;

}

/* =========================
   BUSCADOR
========================= */

const buscarFicha =

document.getElementById(
"buscarFicha"
);

const listaFicha =

document.getElementById(
"listaFicha"
);

const contenidoFicha =

document.getElementById(
"contenidoFicha"
);

/* =========================
   FORMULARIO
========================= */

const formAccion =

document.getElementById(
"formAccion"
);

const tipoAccion =

document.getElementById(
"tipoAccion"
);

const descripcionAccion =

document.getElementById(
"descripcionAccion"
);

const otraDescripcion =

document.getElementById(
"otraDescripcion"
);

const nivelAccion =

document.getElementById(
"nivelAccion"
);

const labelNivel =

document.getElementById(
"labelNivel"
);

const fechaAccion =

document.getElementById(
"fechaAccion"
);

/* =========================
   CARGAR BUSCADOR
========================= */

function cargarBuscadorFicha(){

  listaFicha.innerHTML =
  "";

  estudiantes.forEach(
  function(estudiante){

    const option =

    document.createElement(
    "option"
    );

    option.value =
    estudiante.nombre;

    listaFicha.appendChild(
    option
    );

  });

}

/* =========================
   MOSTRAR FICHA
========================= */

buscarFicha.addEventListener(

"input",

function(){

  const nombre =
  buscarFicha.value;

  const estudiante =

  estudiantes.find(
  e => e.nombre === nombre
  );

  if(!estudiante){

    contenidoFicha.innerHTML =

    "<p>Estudiante no encontrado</p>";

    return;

  }

  let demeritos = 0;
  let redenciones = 0;
  let reconocimientos = 0;

  historial.forEach(function(item){

    if(
      item.estudianteId ===
      estudiante.id
    ){

      if(
        item.tipo ===
        "demerito"
      ){

        demeritos++;

      }

      if(
        item.tipo ===
        "redencion"
      ){

        redenciones++;

      }

      if(
        item.tipo ===
        "reconocimiento"
      ){

        reconocimientos++;

      }

    }

  });

  const total =

  demeritos
  -
  redenciones;

  let alerta =
  "⚪ NORMAL";

  if(total >= 3){

    alerta =
    "🟢 VERDE";

  }

  if(total >= 6){

    alerta =
    "🟡 AMARILLO";

  }

  if(total >= 10){

    alerta =
    "🟠 NARANJA";

  }

  if(total >= 15){

    alerta =
    "🔴 ROJO";

  }

  let html =

  "<h3>" +

  estudiante.nombre +

  "</h3>";

  html +=

  "<p><strong>Grado:</strong> " +

  estudiante.grado +

  "</p>";

  html +=

  "<p><strong>Deméritos:</strong> " +

  demeritos +

  "</p>";

  html +=

  "<p><strong>Redenciones:</strong> " +

  redenciones +

  "</p>";

  html +=

  "<p><strong>Reconocimientos:</strong> " +

  reconocimientos +

  "</p>";

  html +=

  "<p><strong>Total:</strong> " +

  total +

  "</p>";

  html +=

  "<p><strong>Alerta:</strong> " +

  alerta +

  "</p>";

  html +=

  "<h4>Historial</h4>";

  html +=
  "<ul>";

  historial
  .slice()
  .reverse()
  .forEach(function(item){

    if(
      item.estudianteId ===
      estudiante.id
    ){

      html +=

      "<li>" +

      "<button " +

      "onclick='eliminarAccion(\"" +

      item.firebaseId +

      "\")'>" +

      "Eliminar" +

      "</button>" +

      item.tipo.toUpperCase() +

      " | Docente: " +

      item.docente +

      " | " +

      item.descripcion +

      " | " +

      item.fecha +

      "</li>";

    }

  });

  html +=
  "</ul>";

  contenidoFicha.innerHTML =
  html;

});

/* =========================
   LIMPIAR ESTUDIANTE
========================= */

const btnLimpiarBusqueda =

document.getElementById(
"btnLimpiarBusqueda"
);

btnLimpiarBusqueda.addEventListener(

"click",

function(){

  buscarFicha.value = "";

  contenidoFicha.innerHTML =

  "<p>Seleccione un estudiante</p>";

});

cargarBuscadorFicha();
/* =========================
   OPCIONES
========================= */

const faltasLeves = [

"No saludar al entrar o salir del aula",

"Omitir por favor al hacer solicitud",

"Omitir gracias al recibir apoyo",

"No portar materiales escolares",

"Conversar en momentos inadecuados",

"Interrumpir la clase",

"Lanzar objetos pequeños",

"No copiar tareas",

"No mantener orden del aula",

"Uso inadecuado del uniforme",

"Otra"

];

const faltasGraves = [

"Uso de lenguaje irrespetuoso",

"Falta de respeto a compañero",

"Falta de respeto a docente",

"Falta de respeto al personal",

"Uso de dispositivos móviles",

"Mal uso de dispositivo electrónico",

"Salir sin permiso",

"Ocultar información importante",

"Desobediencia reiterada",

"Daño leve a mobiliario",

"Otra"

];

const faltasMuyGraves = [

"Violencia física",

"Destruir pertenencias ajenas",

"Destruir mobiliario escolar",

"Amenazas",

"Acoso escolar",

"Agresión verbal grave",

"Portar objetos peligrosos",

"Fuga de clases",

"Conducta inapropiada reiterada",

"Otra"

];

const opcionesRedencion = [

"Participación positiva",

"Mejora de conducta",

"Apoyo escolar",

"Trabajo colaborativo",

"Respeto constante",

"Entrega puntual de tareas",

"Orden y limpieza",

"Actitud positiva",

"Otra"

];

const opcionesReconocimiento = [

"Excelencia académica",

"Buen compañerismo",

"Liderazgo positivo",

"Respeto ejemplar",

"Responsabilidad",

"Solidaridad",

"Puntualidad",

"Excelente disciplina",

"Otra"

];

/* =========================
   CAMBIO TIPO ACCIÓN
========================= */

tipoAccion.addEventListener(

"change",

function(){

  descripcionAccion.innerHTML =

  '<option value="">Seleccione opción</option>';

  otraDescripcion.style.display =
  "none";

  nivelAccion.style.display =
  "block";

  labelNivel.style.display =
  "block";

  /* =========================
     DEMÉRITO
  ========================= */

  if(
    tipoAccion.value ===
    "demerito"
  ){

    faltasLeves.forEach(function(opcion){

      const option =

      document.createElement(
      "option"
      );

      option.value =
      opcion;

      option.textContent =
      "LEVE - " + opcion;

      descripcionAccion.appendChild(
      option
      );

    });

    faltasGraves.forEach(function(opcion){

      const option =

      document.createElement(
      "option"
      );

      option.value =
      opcion;

      option.textContent =
      "GRAVE - " + opcion;

      descripcionAccion.appendChild(
      option
      );

    });

    faltasMuyGraves.forEach(function(opcion){

      const option =

      document.createElement(
      "option"
      );

      option.value =
      opcion;

      option.textContent =
      "MUY GRAVE - " + opcion;

      descripcionAccion.appendChild(
      option
      );

    });

  }

  /* =========================
     REDENCIÓN
  ========================= */

  if(
    tipoAccion.value ===
    "redencion"
  ){

    nivelAccion.style.display =
    "none";

    labelNivel.style.display =
    "none";

    opcionesRedencion.forEach(
    function(opcion){

      const option =

      document.createElement(
      "option"
      );

      option.value =
      opcion;

      option.textContent =
      opcion;

      descripcionAccion.appendChild(
      option
      );

    });

  }

  /* =========================
     RECONOCIMIENTO
  ========================= */

  if(
    tipoAccion.value ===
    "reconocimiento"
  ){

    nivelAccion.style.display =
    "none";

    labelNivel.style.display =
    "none";

    opcionesReconocimiento.forEach(
    function(opcion){

      const option =

      document.createElement(
      "option"
      );

      option.value =
      opcion;

      option.textContent =
      opcion;

      descripcionAccion.appendChild(
      option
      );

    });

  }

});

/* =========================
   MOSTRAR INPUT OTRO
========================= */

descripcionAccion.addEventListener(

"change",

function(){

  if(
    descripcionAccion.value ===
    "Otra"
  ){

    otraDescripcion.style.display =
    "block";

  }

  else{

    otraDescripcion.style.display =
    "none";

  }

});

/* =========================
   GUARDAR ACCIÓN
========================= */

formAccion.onsubmit =

async function(e){

  e.preventDefault();

  const estudiante =

  estudiantes.find(
  e =>

  e.nombre ===
  buscarFicha.value
  );

  if(!estudiante){

    alert(
    "Seleccione un estudiante"
    );

    return;

  }

  let descripcion =

  descripcionAccion.value;

  if(
    descripcion ===
    "Otra"
  ){

    descripcion =
    otraDescripcion.value;

  }

  let nivel = "";

  if(
    tipoAccion.value ===
    "demerito"
  ){

    if(
      faltasLeves.includes(
      descripcion
      )
    ){

      nivel = "leve";

    }

    if(
      faltasGraves.includes(
      descripcion
      )
    ){

      nivel = "grave";

    }

    if(
      faltasMuyGraves.includes(
      descripcion
      )
    ){

      nivel = "muy grave";

    }

  }

  let puntos = 0;

  if(nivel === "leve"){
    puntos = 1;
  }

  if(nivel === "grave"){
    puntos = 2;
  }

  if(nivel === "muy grave"){
    puntos = 3;
  }

  const nuevaAccion = {

    id: Date.now(),

    estudianteId:
    estudiante.id,

    nombre:
    estudiante.nombre,

    grado:
    estudiante.grado,

    docente:
    usuarioActual,

    tipo:
    tipoAccion.value,

    descripcion:
    descripcion,

    nivel:
    nivel,

    puntos:
    puntos,

    fecha:
    fechaAccion.value
    ||
    new Date()
    .toLocaleDateString()

  };

  try{

    const docRef =

    await addDoc(

      collection(
      db,
      "historial"
      ),

      nuevaAccion

    );

    nuevaAccion.firebaseId =
    docRef.id;

    historial.push(
    nuevaAccion
    );

    actualizarDashboard();

    buscarFicha.dispatchEvent(
    new Event("input")
    );

    mostrarAlertas();

    mostrarHistorialGeneral();

    formAccion.reset();

    mostrarMensaje(
    "Elemento guardado correctamente"
    );

  }
  catch(error){

    console.log(error);

    alert(
    "Error en Firebase"
    );

  }

};
/* =========================
   ELIMINAR ACCIÓN
========================= */

window.eliminarAccion =

async function(firebaseId){

  const confirmar =

  confirm(
  "¿Desea eliminar esta acción?"
  );

  if(!confirmar){
    return;
  }

  try{

    await deleteDoc(

      doc(
      db,
      "historial",
      firebaseId
      )

    );

    historial =

    historial.filter(
    item =>

    item.firebaseId !==
    firebaseId
    );

    actualizarDashboard();

    mostrarAlertas();

    mostrarHistorialGeneral();

    buscarFicha.dispatchEvent(
    new Event("input")
    );

    mostrarMensaje(
    "Acción eliminada"
    );

  }

  catch(error){

    console.log(error);

    alert(
    "Error al eliminar"
    );

  }

};

/* =========================
   ALERTAS
========================= */

const listaAlertas =

document.getElementById(
"listaAlertas"
);

/* =========================
   MOSTRAR ALERTAS
========================= */

function mostrarAlertas(){

  listaAlertas.innerHTML =
  "";

  estudiantes.forEach(function(estudiante){

    let demeritos = 0;

    let redenciones = 0;

    historial.forEach(function(item){

      if(
        item.estudianteId ===
        estudiante.id
      ){

        if(
          item.tipo ===
          "demerito"
        ){

          demeritos++;

        }

        if(
          item.tipo ===
          "redencion"
        ){

          redenciones++;

        }

      }

    });

    const total =

    demeritos
    -
    redenciones;

    if(total >= 3){

      const li =

      document.createElement(
      "li"
      );

      let color =
      "alerta-verde";

      let nivel =
      "VERDE";

      if(total >= 6){

        color =
        "alerta-amarilla";

        nivel =
        "AMARILLO";

      }

      if(total >= 10){

        color =
        "alerta-naranja";

        nivel =
        "NARANJA";

      }

      if(total >= 15){

        color =
        "alerta-roja";

        nivel =
        "ROJO";

      }

      li.className =
      color;

      li.innerHTML =

      estudiante.nombre +

      " | " +

      estudiante.grado +

      " | " +

      total +

      " deméritos | ALERTA " +

      nivel;

      listaAlertas.appendChild(
      li
      );

    }

  });

}

/* =========================
   HISTORIAL GENERAL
========================= */

const listaHistorial =

document.getElementById(
"listaHistorial"
);

/* =========================
   MOSTRAR HISTORIAL
========================= */

function mostrarHistorialGeneral(){

  listaHistorial.innerHTML =
  "";

  historial
  .slice()
  .reverse()
  .forEach(function(item){

    const li =

    document.createElement(
    "li"
    );

    li.innerHTML =

    "<strong>" +

    item.nombre +

    "</strong><br>" +

    item.tipo.toUpperCase() +

    " | " +

    item.descripcion +

    "<br>" +

    "Docente: " +

    item.docente +

    "<br>" +

    "Fecha: " +

    item.fecha;

    listaHistorial.appendChild(
    li
    );

  });

}

/* =========================
   MENSAJES
========================= */

function mostrarMensaje(texto){

  const mensaje =

  document.createElement(
  "div"
  );

  mensaje.innerText =
  texto;

  mensaje.style.position =
  "fixed";

  mensaje.style.top =
  "20px";

  mensaje.style.right =
  "20px";

  mensaje.style.background =
  "#2563eb";

  mensaje.style.color =
  "white";

  mensaje.style.padding =
  "12px 18px";

  mensaje.style.borderRadius =
  "12px";

  mensaje.style.zIndex =
  "9999";

  mensaje.style.boxShadow =
  "0 8px 20px rgba(0,0,0,0.2)";

  document.body.appendChild(
  mensaje
  );

  setTimeout(function(){

    mensaje.remove();

  },2500);

}

/* =========================
   BOTÓN CERRAR SESIÓN
========================= */

const btnCerrarSesion =

document.getElementById(
"btnCerrarSesion"
);

btnCerrarSesion.addEventListener(

"click",

function(){

  sistema.style.display =
  "none";

  loginContainer.style.display =
  "flex";

  formLogin.reset();

});

/* =========================
   MENÚ LATERAL
========================= */

const menuBtns =

document.querySelectorAll(
".menu-btn"
);

const contenidoSections =

document.querySelectorAll(
".contenido-section"
);

menuBtns.forEach(function(btn){

  btn.addEventListener(

  "click",

  function(){

    const sectionId =

    btn.dataset.section;

    contenidoSections.forEach(function(sec){

      sec.style.display =
      "none";

    });

    document.getElementById(
    sectionId
    ).style.display =
    "block";

    menuBtns.forEach(function(b){

      b.style.background =
      "rgba(255,255,255,0.12)";

      b.style.color =
      "white";

    });

    btn.style.background =
    "white";

    btn.style.color =
    "#1e3a8a";

  });

});

/* =========================
   ABRIR DASHBOARD
========================= */

document.querySelector(

'[data-section="dashboardSection"]'

).click();
/* =========================
   ESTADÍSTICAS
========================= */

const tipoEstadistica =

document.getElementById(
"tipoEstadistica"
);

const estadisticasContenido =

document.getElementById(
"estadisticasContenido"
);

/* =========================
   CAMBIO ESTADÍSTICA
========================= */

tipoEstadistica.addEventListener(

"change",

function(){

  generarEstadisticas();

});

/* =========================
   GENERAR ESTADÍSTICAS
========================= */

function generarEstadisticas(){

  estadisticasContenido.innerHTML =
  "";

  let registros =

  [...historial];

  const hoy =
  new Date();

  /* =========================
     SEMANAL
  ========================= */

  if(
    tipoEstadistica.value ===
    "semana"
  ){

    registros = registros.filter(
    function(r){

      const fecha =
      new Date(r.fecha);

      const diferencia =

      (hoy - fecha)

      /

      (1000*60*60*24);

      return diferencia <= 7;

    });

  }

  /* =========================
     MENSUAL
  ========================= */

  if(
    tipoEstadistica.value ===
    "mes"
  ){

    registros = registros.filter(
    function(r){

      const fecha =
      new Date(r.fecha);

      const diferencia =

      (hoy - fecha)

      /

      (1000*60*60*24);

      return diferencia <= 30;

    });

  }

  let html =

  '<table class="tabla-estadisticas">';

  html +=
  "<tr>";

  html +=
  "<th>Grado</th>";

  html +=
  "<th>Deméritos</th>";

  html +=
  "<th>Redenciones</th>";

  html +=
  "<th>Reconocimientos</th>";

  html +=
  "<th>Total</th>";

  html +=
  "</tr>";

  const grados =

  ["4°","5°","6°","7°","8°","9°"];

  let totalGeneralDemeritos = 0;
  let totalGeneralRedenciones = 0;
  let totalGeneralReconocimientos = 0;
  let totalGeneral = 0;

  grados.forEach(function(grado){

    let demeritos = 0;
    let redenciones = 0;
    let reconocimientos = 0;

    registros.forEach(function(item){

      if(item.grado === grado){

        if(
          item.tipo ===
          "demerito"
        ){

          demeritos++;

        }

        if(
          item.tipo ===
          "redencion"
        ){

          redenciones++;

        }

        if(
          item.tipo ===
          "reconocimiento"
        ){

          reconocimientos++;

        }

      }

    });

    const total =

    demeritos
    -
    redenciones;

    totalGeneralDemeritos +=
    demeritos;

    totalGeneralRedenciones +=
    redenciones;

    totalGeneralReconocimientos +=
    reconocimientos;

    totalGeneral +=
    total;

    html +=
    "<tr>";

    html +=
    "<td>" +
    grado +
    "</td>";

    html +=
    "<td>" +
    demeritos +
    "</td>";

    html +=
    "<td>" +
    redenciones +
    "</td>";

    html +=
    "<td>" +
    reconocimientos +
    "</td>";

    html +=
    "<td>" +
    total +
    "</td>";

    html +=
    "</tr>";

  });

  /* =========================
     TOTAL GENERAL
  ========================= */

  html +=

  '<tr class="total-general">';

  html +=
  "<td>TOTAL GENERAL</td>";

  html +=
  "<td>" +
  totalGeneralDemeritos +
  "</td>";

  html +=
  "<td>" +
  totalGeneralRedenciones +
  "</td>";

  html +=
  "<td>" +
  totalGeneralReconocimientos +
  "</td>";

  html +=
  "<td>" +
  totalGeneral +
  "</td>";

  html +=
  "</tr>";

  html +=
  "</table>";

  estadisticasContenido.innerHTML =
  html;

}

/* =========================
   SEGUIMIENTO POR GRADOS
========================= */

const contenidoGrado =

document.getElementById(
"contenidoGrado"
);

const gradoBtns =

document.querySelectorAll(
".grado-btn"
);

/* =========================
   CLICK GRADOS
========================= */
document.addEventListener(

"click",

function(e){

  if(

    e.target.classList.contains(
    "grado-btn"
    )

  ){

    gradoBtns.forEach(function(b){

      b.classList.remove(
      "activo"
      );

    });

    e.target.classList.add(
    "activo"
    );

    mostrarGrado(
    e.target.textContent.trim()
    );

  }

});
/* =========================
   MOSTRAR GRADO
========================= */

function mostrarGrado(grado){

  let html =

  '<table class="tabla-grados">';

  html +=
  "<tr>";

  html +=
  "<th>Estudiante</th>";

  html +=
  "<th>Deméritos</th>";

  html +=
  "<th>Redenciones</th>";

  html +=
  "<th>Reconocimientos</th>";

  html +=
  "<th>Total</th>";

  html +=
  "<th>Alerta</th>";

  html +=
  "</tr>";

  estudiantes.forEach(function(estudiante){

    if(
      estudiante.grado ===
      grado
    ){

      let demeritos = 0;
      let redenciones = 0;
      let reconocimientos = 0;

      historial.forEach(function(item){

        if(
          item.estudianteId ===
          estudiante.id
        ){

          if(
            item.tipo ===
            "demerito"
          ){

            demeritos++;

          }

          if(
            item.tipo ===
            "redencion"
          ){

            redenciones++;

          }

          if(
            item.tipo ===
            "reconocimiento"
          ){

            reconocimientos++;

          }

        }

      });

      const total =

      demeritos
      -
      redenciones;

      let alerta =
      "NORMAL";

      if(total >= 3){
        alerta = "VERDE";
      }

      if(total >= 6){
        alerta = "AMARILLO";
      }

      if(total >= 10){
        alerta = "NARANJA";
      }

      if(total >= 15){
        alerta = "ROJO";
      }

      html +=
      "<tr>";

      html +=
      "<td>" +
      estudiante.nombre +
      "</td>";

      html +=
      "<td>" +
      demeritos +
      "</td>";

      html +=
      "<td>" +
      redenciones +
      "</td>";

      html +=
      "<td>" +
      reconocimientos +
      "</td>";

      html +=
      "<td>" +
      total +
      "</td>";

      html +=
      "<td>" +
      alerta +
      "</td>";

      html +=
      "</tr>";

    }

  });

  html +=
  "</table>";

  contenidoGrado.innerHTML =
  html;

}

/* =========================
   INICIAR SISTEMA
========================= */

async function iniciarSistema(){

  setInterval(async function(){

  await cargarHistorial();

  actualizarSistemaCompleto();

},3000);
  actualizarDashboard();

  mostrarAlertas();

  mostrarHistorialGeneral();

  cargarBuscadorFicha();

}

iniciarSistema();
/* =========================
   FICHA + FORMULARIO JUNTOS
========================= */

const fichaSection =

document.getElementById(
"fichaSection"
);

const accionSection =

document.getElementById(
"accionSection"
);

/* =========================
   CREAR CONTENEDOR
========================= */

const fichaAccionGrid =

document.createElement(
"div"
);

fichaAccionGrid.className =
"ficha-accion-grid";

/* =========================
   MOVER SECCIONES
========================= */

if(
  fichaSection
  &&
  accionSection
){

  fichaSection.parentNode.insertBefore(

    fichaAccionGrid,

    fichaSection

  );

  fichaAccionGrid.appendChild(
  fichaSection
  );

  fichaAccionGrid.appendChild(
  accionSection
  );

}

/* =========================
   MOSTRAR JUNTOS
========================= */

const btnFicha =

document.querySelector(
'[data-section="fichaSection"]'
);

if(btnFicha){

  btnFicha.addEventListener(

  "click",

  function(){

    contenidoSections.forEach(function(sec){

      sec.style.display =
      "none";

    });

    fichaSection.style.display =
    "block";

    accionSection.style.display =
    "block";

  });

}
/* =========================
   FECHA ACTUAL AUTOMÁTICA
========================= */

window.addEventListener(

"load",

function(){

  const hoy =

  new Date();

  const año =
  hoy.getFullYear();

  let mes =

  hoy.getMonth() + 1;

  let dia =
  hoy.getDate();

  if(mes < 10){

    mes =
    "0" + mes;

  }

  if(dia < 10){

    dia =
    "0" + dia;

  }

  fechaAccion.value =

  año +
  "-" +
  mes +
  "-" +
  dia;

});

/* =========================
   ENTER EN BUSCADOR
========================= */

buscarFicha.addEventListener(

"keypress",

function(e){

  if(
    e.key ===
    "Enter"
  ){

    e.preventDefault();

  }

});

/* =========================
   ORDENAR HISTORIAL
========================= */

function ordenarHistorial(){

  historial.sort(function(a,b){

    return new Date(b.fecha)
    -
    new Date(a.fecha);

  });

}

/* =========================
   ACTUALIZAR TODO
========================= */

function actualizarTodo(){

  ordenarHistorial();

  actualizarDashboard();

  mostrarAlertas();

  mostrarHistorialGeneral();

  generarEstadisticas();

  if(
    buscarFicha.value !==
    ""
  ){

    buscarFicha.dispatchEvent(
    new Event("input")
    );

  }

}

/* =========================
   REEMPLAZAR ACTUALIZACIONES
========================= */

/*
REEMPLAZA EN TODO EL SCRIPT:

actualizarDashboard();
mostrarAlertas();
mostrarHistorialGeneral();

POR:

actualizarTodo();

*/

/* =========================
   MENSAJE BIENVENIDA
========================= */

function mostrarBienvenida(){

  mostrarMensaje(

    "Bienvenido(a) " +

    usuarioActual

  );

}

/* =========================
   LOGIN BIENVENIDA
========================= */

/*
DENTRO DEL LOGIN,
DESPUÉS DE:

sistema.style.display =
"block";

AGREGA:

mostrarBienvenida();

*/

/* =========================
   SCROLL SUAVE
========================= */

document.documentElement.style.scrollBehavior =
"smooth";

/* =========================
   FILTRO RÁPIDO GRADOS
========================= */

function limpiarBotonesGrado(){

  gradoBtns.forEach(function(btn){

    btn.classList.remove(
    "activo"
    );

  });

}

/* =========================
   CERRAR SESIÓN COMPLETA
========================= */

btnCerrarSesion.addEventListener(

"click",

function(){

  buscarFicha.value = "";

  contenidoFicha.innerHTML =

  "<p>Seleccione un estudiante</p>";

  formAccion.reset();

  fechaAccion.value = "";

  limpiarBotonesGrado();

  contenidoGrado.innerHTML =

  "<p>Seleccione un grado</p>";

});

/* =========================
   ACTUALIZAR AL CARGAR
========================= */

window.addEventListener(

"load",

function(){

  actualizarTodo();

});
/* =========================
   BÚSQUEDA INTELIGENTE
========================= */

buscarFicha.addEventListener(

"keyup",

function(){

  const texto =

  buscarFicha.value
  .trim()
  .toLowerCase();

  if(texto === ""){

    contenidoFicha.innerHTML =

    "<p>Seleccione un estudiante</p>";

    return;

  }

  const coincidencias =

  estudiantes.filter(function(estudiante){

    return estudiante.nombre
    .toLowerCase()
    .includes(texto);

  });

  if(
    coincidencias.length === 1
  ){

    buscarFicha.value =

    coincidencias[0].nombre;

    buscarFicha.dispatchEvent(
    new Event("input")
    );

  }

});

/* =========================
   RESALTAR ALERTAS
========================= */

function obtenerClaseAlerta(total){

  if(total >= 15){
    return "alerta-roja";
  }

  if(total >= 10){
    return "alerta-naranja";
  }

  if(total >= 6){
    return "alerta-amarilla";
  }

  if(total >= 3){
    return "alerta-verde";
  }

  return "";

}

/* =========================
   EXPORTAR RESUMEN TEXTO
========================= */

function generarResumenTexto(){

  let texto =

  "=== RESUMEN GENERAL ===\n\n";

  estudiantes.forEach(function(estudiante){

    let demeritos = 0;
    let redenciones = 0;
    let reconocimientos = 0;

    historial.forEach(function(item){

      if(
        item.estudianteId ===
        estudiante.id
      ){

        if(item.tipo === "demerito"){
          demeritos++;
        }

        if(item.tipo === "redencion"){
          redenciones++;
        }

        if(item.tipo === "reconocimiento"){
          reconocimientos++;
        }

      }

    });

    const total =

    demeritos
    -
    redenciones;

    texto +=

    estudiante.nombre +
    " | " +

    estudiante.grado +
    " | D:" +

    demeritos +
    " | R:" +

    redenciones +
    " | REC:" +

    reconocimientos +
    " | TOTAL:" +

    total +
    "\n";

  });

  return texto;

}

/* =========================
   BOTÓN EXPORTAR
========================= */

const btnExportar =

document.createElement(
"button"
);

btnExportar.innerText =
"Exportar resumen";

btnExportar.style.marginBottom =
"10px";

/* =========================
   AGREGAR BOTÓN
========================= */

const dashboardSection =

document.getElementById(
"dashboardSection"
);

if(dashboardSection){

  dashboardSection.prepend(
  btnExportar
  );

}

/* =========================
   EXPORTAR TXT
========================= */

btnExportar.addEventListener(

"click",

function(){

  const contenido =

  generarResumenTexto();

  const blob =

  new Blob(
  [contenido],
  { type:"text/plain" }
  );

  const enlace =

  document.createElement(
  "a"
  );

  enlace.href =

  URL.createObjectURL(
  blob
  );

  enlace.download =
  "resumen_educonduct.txt";

  enlace.click();

  mostrarMensaje(
  "Resumen exportado"
  );

});

/* =========================
   ATAJO CTRL + B
========================= */

document.addEventListener(

"keydown",

function(e){

  if(
    e.ctrlKey
    &&
    e.key.toLowerCase() ===
    "b"
  ){

    e.preventDefault();

    buscarFicha.focus();

  }

});

/* =========================
   ATAJO CTRL + G
========================= */

document.addEventListener(

"keydown",

function(e){

  if(
    e.ctrlKey
    &&
    e.key.toLowerCase() ===
    "g"
  ){

    e.preventDefault();

    document.querySelector(
    '[data-section="gradoSection"]'
    ).click();

  }

});

/* =========================
   ATAJO CTRL + D
========================= */

document.addEventListener(

"keydown",

function(e){

  if(
    e.ctrlKey
    &&
    e.key.toLowerCase() ===
    "d"
  ){

    e.preventDefault();

    document.querySelector(
    '[data-section="dashboardSection"]'
    ).click();

  }

});
/* =========================
   CONTADOR TIEMPO REAL
========================= */

function contarAccionesEstudiante(id){

  let demeritos = 0;
  let redenciones = 0;
  let reconocimientos = 0;

  historial.forEach(function(item){

    if(
      item.estudianteId === id
    ){

      if(
        item.tipo ===
        "demerito"
      ){

        demeritos++;

      }

      if(
        item.tipo ===
        "redencion"
      ){

        redenciones++;

      }

      if(
        item.tipo ===
        "reconocimiento"
      ){

        reconocimientos++;

      }

    }

  });

  return {

    demeritos:
    demeritos,

    redenciones:
    redenciones,

    reconocimientos:
    reconocimientos,

    total:
    demeritos - redenciones

  };

}

/* =========================
   TOP ESTUDIANTES
========================= */

function obtenerTopEstudiantes(){

  let lista = [];

  estudiantes.forEach(function(estudiante){

    const datos =

    contarAccionesEstudiante(
    estudiante.id
    );

    lista.push({

      nombre:
      estudiante.nombre,

      grado:
      estudiante.grado,

      total:
      datos.total

    });

  });

  lista.sort(function(a,b){

    return b.total - a.total;

  });

  return lista
.filter(function(item){

  return item.total > 0;

})
.slice(0,5);
}

/* =========================
   MOSTRAR TOP
========================= */

function mostrarTopEstudiantes(){

  const top =

  obtenerTopEstudiantes();

  let html =

  '<div class="card">';

  html +=
  "<h2>Top seguimiento conductual</h2>";

  html +=
  "<ul>";

  top.forEach(function(item){

    html +=

    "<li>" +

    item.nombre +

    " | " +

    item.grado +

    " | Total: " +

    item.total +

    "</li>";

  });

  html +=
  "</ul>";

  html +=
  "</div>";

  const dashboardSection =

  document.getElementById(
  "dashboardSection"
  );

  const topExistente =

  document.getElementById(
  "topConductual"
  );

  if(topExistente){

    topExistente.remove();

  }

  const div =

  document.createElement(
  "div"
  );

  div.id =
  "topConductual";

  div.innerHTML =
  html;

  dashboardSection.appendChild(
  div
  );

}

/* =========================
   ACTUALIZAR TODO MEJORADO
========================= */

function actualizarTodoCompleto(){

  actualizarTodo();

  mostrarTopEstudiantes();

}

/* =========================
   REEMPLAZAR
========================= */

/*
REEMPLAZA:

actualizarTodo();

POR:

actualizarTodoCompleto();

EN TODO EL SCRIPT
*/

/* =========================
   SONIDO GUARDADO
========================= */

function sonidoGuardado(){

  const audio =

  new Audio(
  "https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg"
  );

  audio.volume =
  0.2;

  audio.play();

}

/* =========================
   REEMPLAZAR MENSAJE
========================= */

/*
DESPUÉS DE:

mostrarMensaje(
"Elemento guardado correctamente"
);

AGREGA:

sonidoGuardado();

*/

/* =========================
   VALIDAR DESCRIPCIÓN
========================= */

function validarFormulario(){

  if(
    tipoAccion.value === ""
  ){

    alert(
    "Seleccione tipo de acción"
    );

    return false;

  }

  if(
    descripcionAccion.value === ""
  ){

    alert(
    "Seleccione descripción"
    );

    return false;

  }

  return true;

}

/* =========================
   VALIDACIÓN FORM
========================= */

/*
ANTES DE:

const nuevaAccion = {

AGREGA:

if(!validarFormulario()){
  return;
}

*/

/* =========================
   MOSTRAR DOCENTE ACTIVO
========================= */

function mostrarDocenteActivo(){

  const div =

  document.createElement(
  "div"
  );

  div.innerHTML =

  "<strong>Docente activo:</strong> " +

  usuarioActual;

  div.style.marginBottom =
  "10px";

  div.style.fontSize =
  "12px";

  div.style.color =
  "#1e3a8a";

  const accionSection =

  document.getElementById(
  "accionSection"
  );

  accionSection.prepend(
  div
  );

}

/* =========================
   LOGIN DOCENTE
========================= */

/*
DENTRO DEL LOGIN,
DESPUÉS DE:

mostrarBienvenida();

AGREGA:

mostrarDocenteActivo();

*/

/* =========================
   FINAL
========================= */

console.log(
"EduConduct iniciado correctamente"
);
/* =========================
   FILTRO POR DOCENTE
========================= */

function obtenerAccionesDocente(nombreDocente){

  return historial.filter(function(item){

    return item.docente ===
    nombreDocente;

  });

}

/* =========================
   PANEL DOCENTE
========================= */

function mostrarPanelDocente(){

  const acciones =

  obtenerAccionesDocente(
  usuarioActual
  );

  let demeritos = 0;
  let redenciones = 0;
  let reconocimientos = 0;

  acciones.forEach(function(item){

    if(item.tipo === "demerito"){
      demeritos++;
    }

    if(item.tipo === "redencion"){
      redenciones++;
    }

    if(item.tipo === "reconocimiento"){
      reconocimientos++;
    }

  });

  const total =

  demeritos
  -
  redenciones;

  const html =

  '<div class="card" id="panelDocente">' +

  '<h2>Resumen del docente</h2>' +

  '<p><strong>Docente:</strong> ' +

  usuarioActual +

  '</p>' +

  '<p><strong>Deméritos asignados:</strong> ' +

  demeritos +

  '</p>' +

  '<p><strong>Redenciones:</strong> ' +

  redenciones +

  '</p>' +

  '<p><strong>Reconocimientos:</strong> ' +

  reconocimientos +

  '</p>' +

  '<p><strong>Total:</strong> ' +

  total +

  '</p>' +

  '</div>';

  const dashboardSection =

  document.getElementById(
  "dashboardSection"
  );

  const panelExistente =

  document.getElementById(
  "panelDocente"
  );

  if(panelExistente){

    panelExistente.remove();

  }

  const div =

  document.createElement(
  "div"
  );

  div.innerHTML =
  html;

  dashboardSection.appendChild(
  div.firstChild
  );

}

/* =========================
   ESTUDIANTES CRÍTICOS
========================= */

function obtenerEstudiantesCriticos(){

  let lista = [];

  estudiantes.forEach(function(estudiante){

    const datos =

    contarAccionesEstudiante(
    estudiante.id
    );

    if(datos.total >= 10){

      lista.push({

        nombre:
        estudiante.nombre,

        grado:
        estudiante.grado,

        total:
        datos.total

      });

    }

  });

  return lista;

}

/* =========================
   MOSTRAR CRÍTICOS
========================= */

function mostrarCriticos(){

  const lista =

  obtenerEstudiantesCriticos();

  let html =

  '<div class="card" id="panelCriticos">';

  html +=
  "<h2>Estudiantes críticos</h2>";

  if(lista.length === 0){

    html +=
    "<p>No hay estudiantes críticos</p>";

  }

  else{

    html +=
    "<ul>";

    lista.forEach(function(item){

      html +=

      "<li>" +

      item.nombre +

      " | " +

      item.grado +

      " | Total: " +

      item.total +

      "</li>";

    });

    html +=
    "</ul>";

  }

  html +=
  "</div>";

  const dashboardSection =

  document.getElementById(
  "dashboardSection"
  );

  const panelExistente =

  document.getElementById(
  "panelCriticos"
  );

  if(panelExistente){

    panelExistente.remove();

  }

  const div =

  document.createElement(
  "div"
  );

  div.innerHTML =
  html;

  dashboardSection.appendChild(
  div.firstChild
  );

}

/* =========================
   ACTUALIZAR TODO PRO
========================= */

function actualizarSistemaCompleto(){

  actualizarTodoCompleto();

  mostrarPanelDocente();

  mostrarCriticos();

}

/* =========================
   REEMPLAZAR
========================= */

/*
REEMPLAZA EN TODO EL SCRIPT:

actualizarTodoCompleto();

POR:

actualizarSistemaCompleto();

*/

/* =========================
   AUTO COMPLETAR FECHA
========================= */

function colocarFechaActual(){

  const hoy =

  new Date();

  const año =
  hoy.getFullYear();

  let mes =
  hoy.getMonth() + 1;

  let dia =
  hoy.getDate();

  if(mes < 10){
    mes = "0" + mes;
  }

  if(dia < 10){
    dia = "0" + dia;
  }

  fechaAccion.value =

  año +
  "-" +
  mes +
  "-" +
  dia;

}

colocarFechaActual();

/* =========================
   ENFOQUE AUTOMÁTICO
========================= */

window.addEventListener(

"load",

function(){

  document.getElementById(
  "usuario"
  ).focus();

});

/* =========================
   FIN
========================= */

console.log(
"Sistema disciplinario cargado"
);
/* =========================
   REPORTE INSTITUCIONAL
========================= */

function generarReporteInstitucional(){

  let ventana =

  window.open(
  "",
  "_blank"
  );

  let contenido =

  `
  <html>

  <head>

    <title>
      Reporte EduConduct
    </title>

    <style>

      body{
        font-family:Arial;
        padding:30px;
        color:#1e293b;
      }

      .encabezado{
        display:flex;
        justify-content:space-between;
        align-items:center;
        margin-bottom:25px;
      }

      .encabezado img{
        width:90px;
        height:90px;
        object-fit:contain;
      }

      .titulo{
        text-align:center;
        flex:1;
      }

      .titulo h1{
        margin:0;
        color:#1e3a8a;
      }

      .titulo h2{
        margin:5px 0;
        font-size:18px;
      }

      .titulo p{
        margin:0;
      }

      table{
        width:100%;
        border-collapse:collapse;
        margin-top:20px;
      }

      th{
        background:#2563eb;
        color:white;
        padding:10px;
        border:1px solid #dbeafe;
      }

      td{
        padding:10px;
        border:1px solid #dbeafe;
        text-align:center;
      }

      .total{
        background:#1e3a8a;
        color:white;
        font-weight:bold;
      }

    </style>

  </head>

  <body>

    <div class="encabezado">

      <img src="logo-mined.png">

      <div class="titulo">

        <h1>
          Centro Escolar Cantón El Norte
        </h1>

        <h2>
          Sistema EduConduct
        </h2>

        <p>
          Reporte disciplinario institucional
        </p>

      </div>

      <img src="logo-escuela.png">

    </div>

    <table>

      <tr>

        <th>
          Estudiante
        </th>

        <th>
          Grado
        </th>

        <th>
          Deméritos
        </th>

        <th>
          Redenciones
        </th>

        <th>
          Reconocimientos
        </th>

        <th>
          Total
        </th>

      </tr>
  `;

  let totalGeneral = 0;

  estudiantes.forEach(function(estudiante){

    const datos =

    contarAccionesEstudiante(
    estudiante.id
    );

    totalGeneral +=
    datos.total;

    contenido +=

    `
    <tr>

      <td>
        ${estudiante.nombre}
      </td>

      <td>
        ${estudiante.grado}
      </td>

      <td>
        ${datos.demeritos}
      </td>

      <td>
        ${datos.redenciones}
      </td>

      <td>
        ${datos.reconocimientos}
      </td>

      <td>
        ${datos.total}
      </td>

    </tr>
    `;

  });

  contenido +=

  `
    <tr class="total">

      <td colspan="5">
        TOTAL GENERAL
      </td>

      <td>
        ${totalGeneral}
      </td>

    </tr>

    </table>

  </body>

  </html>
  `;

  ventana.document.write(
  contenido
  );

  ventana.document.close();

  ventana.print();

}

/* =========================
   BOTÓN REPORTE
========================= */

const btnReporte =

document.createElement(
"button"
);

btnReporte.innerText =
"Generar reporte";

btnReporte.style.marginBottom =
"10px";

btnReporte.style.marginRight =
"10px";

/* =========================
   AGREGAR BOTÓN
========================= */

if(dashboardSection){

  dashboardSection.prepend(
  btnReporte
  );

}

/* =========================
   CLICK REPORTE
========================= */

btnReporte.addEventListener(

"click",

function(){

  generarReporteInstitucional();

});

/* =========================
   REPORTE INDIVIDUAL
========================= */

function generarReporteAlumno(){

  const estudiante =

  estudiantes.find(
  e =>

  e.nombre ===
  buscarFicha.value
  );

  if(!estudiante){

    alert(
    "Seleccione estudiante"
    );

    return;

  }

  let ventana =

  window.open(
  "",
  "_blank"
  );

  let contenido =

  `
  <html>

  <head>

    <title>
      Reporte Individual
    </title>

    <style>

      body{
        font-family:Arial;
        padding:30px;
      }

      .encabezado{
        display:flex;
        justify-content:space-between;
        align-items:center;
      }

      .encabezado img{
        width:80px;
      }

      .titulo{
        text-align:center;
        flex:1;
      }

      table{
        width:100%;
        border-collapse:collapse;
        margin-top:20px;
      }

      th{
        background:#2563eb;
        color:white;
        padding:10px;
      }

      td{
        border:1px solid #dbeafe;
        padding:10px;
      }

    </style>

  </head>

  <body>

    <div class="encabezado">

      <img src="logo-mined.png">

      <div class="titulo">

        <h2>
          Centro Escolar Cantón El Norte
        </h2>

        <h3>
          Reporte individual
        </h3>

      </div>

      <img src="logo-escuela.png">

    </div>

    <h3>
      ${estudiante.nombre}
    </h3>

    <p>
      <strong>Grado:</strong>
      ${estudiante.grado}
    </p>

    <table>

      <tr>

        <th>Tipo</th>

        <th>Descripción</th>

        <th>Docente</th>

        <th>Fecha</th>

      </tr>
  `;

  historial.forEach(function(item){

    if(
      item.estudianteId ===
      estudiante.id
    ){

      contenido +=

      `
      <tr>

        <td>
          ${item.tipo}
        </td>

        <td>
          ${item.descripcion}
        </td>

        <td>
          ${item.docente}
        </td>

        <td>
          ${item.fecha}
        </td>

      </tr>
      `;

    }

  });

  contenido +=

  `
    </table>

  </body>

  </html>
  `;

  ventana.document.write(
  contenido
  );

  ventana.document.close();

  ventana.print();

}

/* =========================
   BOTÓN REPORTE ALUMNO
========================= */

const btnReporteAlumno =

document.createElement(
"button"
);

btnReporteAlumno.innerText =
"Reporte estudiante";

btnReporteAlumno.style.marginBottom =
"10px";

/* =========================
   AGREGAR BOTÓN
========================= */

if(fichaSection){

  fichaSection.prepend(
  btnReporteAlumno
  );

}

/* =========================
   CLICK REPORTE ALUMNO
========================= */

btnReporteAlumno.addEventListener(

"click",

function(){

  generarReporteAlumno();

});
/* =========================
   FILTRO REPORTE POR FECHA
========================= */

function filtrarPorFecha(

  fechaInicio,
  fechaFin

){

  return historial.filter(function(item){

    const fecha =

    new Date(item.fecha);

    return fecha >= fechaInicio
    &&
    fecha <= fechaFin;

  });

}

/* =========================
   REPORTE SEMANAL
========================= */

function generarReporteSemanal(){

  const hoy =
  new Date();

  const semana =
  new Date();

  semana.setDate(
  hoy.getDate() - 7
  );

  const registros =

  filtrarPorFecha(
  semana,
  hoy
  );

  generarReportePeriodo(

    registros,

    "Reporte semanal"

  );

}

/* =========================
   REPORTE MENSUAL
========================= */

function generarReporteMensual(){

  const hoy =
  new Date();

  const mes =
  new Date();

  mes.setDate(
  hoy.getDate() - 30
  );

  const registros =

  filtrarPorFecha(
  mes,
  hoy
  );

  generarReportePeriodo(

    registros,

    "Reporte mensual"

  );

}

/* =========================
   GENERAR REPORTE PERIODO
========================= */

function generarReportePeriodo(

  registros,
  titulo

){

  let ventana =

  window.open(
  "",
  "_blank"
  );

  let contenido =

  `
  <html>

  <head>

    <title>
      ${titulo}
    </title>

    <style>

      body{
        font-family:Arial;
        padding:30px;
      }

      .encabezado{
        display:flex;
        justify-content:space-between;
        align-items:center;
      }

      .encabezado img{
        width:85px;
      }

      .titulo{
        text-align:center;
        flex:1;
      }

      table{
        width:100%;
        border-collapse:collapse;
        margin-top:20px;
      }

      th{
        background:#2563eb;
        color:white;
        padding:10px;
      }

      td{
        border:1px solid #dbeafe;
        padding:10px;
        text-align:center;
      }

    </style>

  </head>

  <body>

    <div class="encabezado">

      <img src="logo-mined.png">

      <div class="titulo">

        <h2>
          Centro Escolar Cantón El Norte
        </h2>

        <h3>
          ${titulo}
        </h3>

      </div>

      <img src="logo-escuela.png">

    </div>

    <table>

      <tr>

        <th>
          Estudiante
        </th>

        <th>
          Grado
        </th>

        <th>
          Tipo
        </th>

        <th>
          Descripción
        </th>

        <th>
          Docente
        </th>

        <th>
          Fecha
        </th>

      </tr>
  `;

  registros.forEach(function(item){

    contenido +=

    `
    <tr>

      <td>
        ${item.nombre}
      </td>

      <td>
        ${item.grado}
      </td>

      <td>
        ${item.tipo}
      </td>

      <td>
        ${item.descripcion}
      </td>

      <td>
        ${item.docente}
      </td>

      <td>
        ${item.fecha}
      </td>

    </tr>
    `;

  });

  contenido +=

  `
    </table>

  </body>

  </html>
  `;

  ventana.document.write(
  contenido
  );

  ventana.document.close();

  ventana.print();

}

/* =========================
   BOTONES REPORTE
========================= */

const btnReporteSemanal =

document.createElement(
"button"
);

btnReporteSemanal.innerText =
"Reporte semanal";

btnReporteSemanal.style.marginRight =
"10px";

const btnReporteMensual =

document.createElement(
"button"
);

btnReporteMensual.innerText =
"Reporte mensual";

btnReporteMensual.style.marginRight =
"10px";

/* =========================
   AGREGAR BOTONES
========================= */

if(dashboardSection){

  dashboardSection.prepend(
  btnReporteMensual
  );

  dashboardSection.prepend(
  btnReporteSemanal
  );

}

/* =========================
   EVENTOS BOTONES
========================= */

btnReporteSemanal.addEventListener(

"click",

function(){

  generarReporteSemanal();

});

btnReporteMensual.addEventListener(

"click",

function(){

  generarReporteMensual();

});

/* =========================
   BUSCADOR GRADOS
========================= */

const buscadorGrado =

document.createElement(
"input"
);

buscadorGrado.placeholder =
"Buscar estudiante en grado";

buscadorGrado.style.marginBottom =
"10px";

/* =========================
   AGREGAR BUSCADOR
========================= */

const gradoSection =

document.getElementById(
"gradoSection"
);

if(gradoSection){

  gradoSection.prepend(
  buscadorGrado
  );

}

/* =========================
   FILTRO TABLA GRADOS
========================= */

buscadorGrado.addEventListener(

"keyup",

function(){

  const texto =

  buscadorGrado.value
  .toLowerCase();

  const filas =

  document.querySelectorAll(
  ".tabla-grados tr"
  );

  filas.forEach(function(fila,index){

    if(index === 0){
      return;
    }

    if(

      fila.innerText
      .toLowerCase()
      .includes(texto)

    ){

      fila.style.display =
      "";

    }

    else{

      fila.style.display =
      "none";

    }

  });

});
/* =========================
   RESPALDO LOCAL
========================= */

  localStorage.setItem(

    "educonduct_historial",

    JSON.stringify(historial)

  );
/* =========================
   CARGAR RESPALDO
========================= */

  const datos =

  localStorage.getItem(
  "educonduct_historial"
  );

  if(datos){

    const respaldo =

    JSON.parse(datos);

    if(
      respaldo.length >
      historial.length
    ){

      historial =
      respaldo;

    }

  }
/* =========================
   AUTO GUARDADADO

/* =========================
   CONTADOR GENERAL
========================= */

function obtenerResumenGeneral(){

  let demeritos = 0;
  let redenciones = 0;
  let reconocimientos = 0;

  historial.forEach(function(item){

    if(item.tipo === "demerito"){
      demeritos++;
    }

    if(item.tipo === "redencion"){
      redenciones++;
    }

    if(item.tipo === "reconocimiento"){
      reconocimientos++;
    }

  });

  return {

    demeritos:
    demeritos,

    redenciones:
    redenciones,

    reconocimientos:
    reconocimientos,

    total:
    demeritos - redenciones

  };

}

/* =========================
   PANEL GENERAL
========================= */

function mostrarResumenGeneral(){

  const datos =

  obtenerResumenGeneral();

  let panel =

  document.getElementById(
  "panelResumenGeneral"
  );

  if(panel){

    panel.remove();

  }

  panel =

  document.createElement(
  "div"
  );

  panel.id =
  "panelResumenGeneral";

  panel.className =
  "card";

  panel.innerHTML =

  "<h2>Resumen institucional</h2>" +

  "<p><strong>Total deméritos:</strong> " +

  datos.demeritos +

  "</p>" +

  "<p><strong>Total redenciones:</strong> " +

  datos.redenciones +

  "</p>" +

  "<p><strong>Total reconocimientos:</strong> " +

  datos.reconocimientos +

  "</p>" +

  "<p><strong>Total general:</strong> " +

  datos.total +

  "</p>";

  dashboardSection.appendChild(
  panel
  );

}

/* =========================
   DETALLE ESTUDIANTE
========================= */

function obtenerDetalleEstudiante(

  estudianteId

){

  return historial.filter(function(item){

    return item.estudianteId ===
    estudianteId;

  });

}

/* =========================
   EXPORTAR JSON
========================= */

function exportarJSON(){

  const contenido =

  JSON.stringify(
  historial,
  null,
  2
  );

  const blob =

  new Blob(
  [contenido],
  {
    type:"application/json"
  }
  );

  const enlace =

  document.createElement(
  "a"
  );

  enlace.href =

  URL.createObjectURL(
  blob
  );

  enlace.download =
  "educonduct_respaldo.json";

  enlace.click();

  mostrarMensaje(
  "Respaldo exportado"
  );

}

/* =========================
   BOTÓN JSON
========================= */

const btnJSON =

document.createElement(
"button"
);

btnJSON.innerText =
"Exportar respaldo";

/* =========================
   AGREGAR BOTÓN
========================= */

if(dashboardSection){

  dashboardSection.prepend(
  btnJSON
  );

}

/* =========================
   EVENTO EXPORTAR
========================= */

btnJSON.addEventListener(

"click",

function(){

  exportarJSON();

});

/* =========================
   IMPORTAR JSON
========================= */

function importarJSON(archivo){

  const lector =

  new FileReader();

  lector.onload =

  function(e){

    try{

      const datos =

      JSON.parse(
      e.target.result
      );

      if(
        Array.isArray(datos)
      ){

        historial =
        datos;

        actualizarSistemaCompleto();

        mostrarMensaje(
        "Respaldo importado"
        );

      }

    }

    catch(error){

      alert(
      "Archivo inválido"
      );

    }

  };

  lector.readAsText(
  archivo
  );

}

/* =========================
   INPUT IMPORTAR
========================= */

const inputImportar =

document.createElement(
"input"
);

inputImportar.type =
"file";

inputImportar.accept =
".json";

inputImportar.style.display =
"none";

/* =========================
   BOTÓN IMPORTAR
========================= */

const btnImportar =

document.createElement(
"button"
);

btnImportar.innerText =
"Importar respaldo";

btnImportar.style.marginRight =
"10px";

/* =========================
   AGREGAR BOTÓN
========================= */

if(dashboardSection){

  dashboardSection.prepend(
  btnImportar
  );

  dashboardSection.appendChild(
  inputImportar
  );

}

/* =========================
   EVENTOS IMPORTAR
========================= */

btnImportar.addEventListener(

"click",

function(){

  inputImportar.click();

});

inputImportar.addEventListener(

"change",

function(){

  if(
    inputImportar.files.length > 0
  ){

    importarJSON(
    inputImportar.files[0]
    );

  }

});

/* =========================
   ACTUALIZAR PANEL
========================= */

/*
DENTRO DE:

actualizarSistemaCompleto()

AGREGA:

*/
/* =========================
   GRÁFICAS ESTADÍSTICAS
========================= */

function generarGraficaEstadisticas(){

  let panel =

  document.getElementById(
  "graficaEstadisticas"
  );

  if(panel){

    panel.remove();

  }

  panel =

  document.createElement(
  "div"
  );

  panel.id =
  "graficaEstadisticas";

  panel.className =
  "card";

  let html =

  "<h2>Resumen visual</h2>";

  const grados =

  ["4°","5°","6°","7°","8°","9°"];

  grados.forEach(function(grado){

    let demeritos = 0;

    let redenciones = 0;

    historial.forEach(function(item){

      if(
        item.grado === grado
      ){

        if(
          item.tipo ===
          "demerito"
        ){

          demeritos++;

        }

        if(
          item.tipo ===
          "redencion"
        ){

          redenciones++;

        }

      }

    });

    const total =

    demeritos
    -
    redenciones;

    const ancho =

    total * 12;

    html +=

    "<div style='margin-bottom:12px;'>";

    html +=

    "<strong>" +

    grado +

    "</strong>";

    html +=

    "<div style='background:#dbeafe;height:20px;border-radius:10px;overflow:hidden;'>";

    html +=

    "<div style='width:" +

    ancho +

    "px;height:20px;background:#2563eb;border-radius:10px;'></div>";

    html +=

    "</div>";

    html +=

    "<small>Total: " +

    total +

    "</small>";

    html +=

    "</div>";

  });

  panel.innerHTML =
  html;

  dashboardSection.appendChild(
  panel
  );

}

/* =========================
   ÚLTIMAS ACCIONES
========================= */

function mostrarUltimasAcciones(){

  let panel =

  document.getElementById(
  "ultimasAcciones"
  );

  if(panel){

    panel.remove();

  }

  panel =

  document.createElement(
  "div"
  );

  panel.id =
  "ultimasAcciones";

  panel.className =
  "card";

  let html =

  "<h2>Últimas acciones</h2>";

  html +=
  "<ul>";

  historial
  .slice()
  .reverse()
  .slice(0,10)
  .forEach(function(item){

    html +=

    "<li style='margin-bottom:8px;'>" +

    "<strong>" +

    item.nombre +

    "</strong><br>" +

    item.tipo.toUpperCase() +

    " | " +

    item.descripcion +

    "<br>" +

    item.fecha +

    "</li>";

  });

  html +=
  "</ul>";

  panel.innerHTML =
  html;

  dashboardSection.appendChild(
  panel
  );

}

/* =========================
   DOCENTES MÁS ACTIVOS
========================= */

function mostrarDocentesActivos(){

  let contador = {};

  historial.forEach(function(item){

    if(!contador[item.docente]){

      contador[item.docente] = 0;

    }

    contador[item.docente]++;

  });

  let lista = [];

  for(let docente in contador){

    lista.push({

      docente:
      docente,

      total:
      contador[docente]

    });

  }

  lista.sort(function(a,b){

    return b.total - a.total;

  });

  let panel =

  document.getElementById(
  "docentesActivos"
  );

  if(panel){

    panel.remove();

  }

  panel =

  document.createElement(
  "div"
  );

  panel.id =
  "docentesActivos";

  panel.className =
  "card";

  let html =

  "<h2>Docentes más activos</h2>";

  html +=
  "<ul>";

  lista.forEach(function(item){

    html +=

    "<li>" +

    item.docente +

    " | " +

    item.total +

    " acciones" +

    "</li>";

  });

  html +=
  "</ul>";

  panel.innerHTML =
  html;

  dashboardSection.appendChild(
  panel
  );

}

/* =========================
   ACTUALIZACIÓN TOTAL
========================= */

function actualizarPanelesDashboard(){

  mostrarTopEstudiantes();

  mostrarPanelDocente();

  mostrarCriticos();

  mostrarUltimasAcciones();

  mostrarDocentesActivos();

}

/* =========================
   REEMPLAZAR
========================= */

/*
DENTRO DE:

actualizarSistemaCompleto()

AGREGA:

actualizarPanelesDashboard();

*/

/* =========================
   CONTADOR AUTOMÁTICO
========================= */

setInterval(function(){

  actualizarPanelesDashboard();

},15000);

/* =========================
   LIMPIAR ESTADÍSTICAS
========================= */

function limpiarEstadisticas(){

  estadisticasContenido.innerHTML =

  "<p>Seleccione tipo de estadística</p>";

  tipoEstadistica.value =
  "";

}

/* =========================
   DOBLE CLICK RESET
========================= */

dashboardSection.addEventListener(

"dblclick",

function(){

  limpiarEstadisticas();

  mostrarMensaje(
  "Panel reiniciado"
  );

});

/* =========================
   VERIFICACIÓN
========================= */

console.log(
"Paneles avanzados cargados"
);
/* =========================
   FILTRO POR TIPO
========================= */

const filtroTipo =

document.createElement(
"select"
);

filtroTipo.innerHTML =

`
<option value="">
Todos los tipos
</option>

<option value="demerito">
Deméritos
</option>

<option value="redencion">
Redenciones
</option>

<option value="reconocimiento">
Reconocimientos
</option>
`;

/* =========================
   AGREGAR FILTRO
========================= */

if(historialSection){

  historialSection.prepend(
  filtroTipo
  );

}

/* =========================
   FILTRAR HISTORIAL
========================= */

filtroTipo.addEventListener(

"change",

function(){

  const tipo =
  filtroTipo.value;

  listaHistorial.innerHTML =
  "";

  let registros =
  historial;

  if(tipo !== ""){

    registros =

    historial.filter(function(item){

      return item.tipo ===
      tipo;

    });

  }

  registros
  .slice()
  .reverse()
  .forEach(function(item){

    const li =

    document.createElement(
    "li"
    );

    li.innerHTML =

    "<strong>" +

    item.nombre +

    "</strong><br>" +

    item.tipo.toUpperCase() +

    " | " +

    item.descripcion +

    "<br>" +

    "Docente: " +

    item.docente +

    "<br>" +

    "Fecha: " +

    item.fecha;

    listaHistorial.appendChild(
    li
    );

  });

});

/* =========================
   FILTRO POR GRADO
========================= */

const filtroGrado =

document.createElement(
"select"
);

filtroGrado.innerHTML =

`
<option value="">
Todos los grados
</option>

<option value="4°">4°</option>
<option value="5°">5°</option>
<option value="6°">6°</option>
<option value="7°">7°</option>
<option value="8°">8°</option>
<option value="9°">9°</option>
`;

/* =========================
   AGREGAR FILTRO
========================= */

if(historialSection){

  historialSection.prepend(
  filtroGrado
  );

}

/* =========================
   FILTRAR POR GRADO
========================= */

filtroGrado.addEventListener(

"change",

function(){

  aplicarFiltrosHistorial();

});

/* =========================
   COMBINAR FILTROS
========================= */

function aplicarFiltrosHistorial(){

  const tipo =
  filtroTipo.value;

  const grado =
  filtroGrado.value;

  listaHistorial.innerHTML =
  "";

  let registros =
  historial;

  if(tipo !== ""){

    registros = registros.filter(
    function(item){

      return item.tipo ===
      tipo;

    });

  }

  if(grado !== ""){

    registros = registros.filter(
    function(item){

      return item.grado ===
      grado;

    });

  }

  registros
  .slice()
  .reverse()
  .forEach(function(item){

    const li =

    document.createElement(
    "li"
    );

    li.innerHTML =

    "<strong>" +

    item.nombre +

    "</strong><br>" +

    item.tipo.toUpperCase() +

    " | " +

    item.descripcion +

    "<br>" +

    "Docente: " +

    item.docente +

    "<br>" +

    "Fecha: " +

    item.fecha;

    listaHistorial.appendChild(
    li
    );

  });

}

/* =========================
   BUSCADOR HISTORIAL
========================= */

const buscadorHistorial =

document.createElement(
"input"
);

buscadorHistorial.placeholder =
"Buscar en historial";

/* =========================
   AGREGAR BUSCADOR
========================= */

if(historialSection){

  historialSection.prepend(
  buscadorHistorial
  );

}

/* =========================
   BUSCAR HISTORIAL
========================= */

buscadorHistorial.addEventListener(

"keyup",

function(){

  const texto =

  buscadorHistorial.value
  .toLowerCase();

  const elementos =

  listaHistorial.querySelectorAll(
  "li"
  );

  elementos.forEach(function(li){

    if(

      li.innerText
      .toLowerCase()
      .includes(texto)

    ){

      li.style.display =
      "";

    }

    else{

      li.style.display =
      "none";

    }

  });

});

/* =========================
   CONTADOR HISTORIAL
========================= */

function mostrarCantidadHistorial(){

  let contador =

  document.getElementById(
  "contadorHistorial"
  );

  if(contador){

    contador.remove();

  }

  contador =

  document.createElement(
  "p"
  );

  contador.id =
  "contadorHistorial";

  contador.style.marginBottom =
  "10px";

  contador.innerHTML =

  "<strong>Total registros:</strong> " +

  historial.length;

  historialSection.prepend(
  contador
  );

}

/* =========================
   ACTUALIZAR HISTORIAL
========================= */

/*
DENTRO DE:

mostrarHistorialGeneral();

AGREGA:

mostrarCantidadHistorial();

*/

/* =========================
   SCROLL HISTORIAL
========================= */

listaHistorial.style.maxHeight =
"600px";

listaHistorial.style.overflowY =
"auto";

/* =========================
   FIN
========================= */

console.log(
"Historial avanzado cargado"
);
/* =========================
   CITATORIO
========================= */

function generarCitatorio(){

  const estudiante =

  estudiantes.find(
  e =>

  e.nombre ===
  buscarFicha.value
  );

  if(!estudiante){

    alert(
    "Seleccione estudiante"
    );

    return;

  }

  let ventana =

  window.open(
  "",
  "_blank"
  );

  const fechaActual =

  new Date()
  .toLocaleDateString();

  const contenido =

  `
  <html>

  <head>

    <title>
      Citatorio
    </title>

    <style>

      body{
        font-family:Arial;
        padding:40px;
        color:#1e293b;
      }

      .encabezado{
        display:flex;
        justify-content:space-between;
        align-items:center;
        margin-bottom:30px;
      }

      .encabezado img{
        width:90px;
        height:90px;
        object-fit:contain;
      }

      .titulo{
        flex:1;
        text-align:center;
      }

      h1{
        color:#1e3a8a;
        margin:0;
      }

      .contenido{
        margin-top:40px;
        line-height:1.8;
        font-size:18px;
      }

      .firma{
        margin-top:80px;
      }

    </style>

  </head>

  <body>

    <div class="encabezado">

      <img src="logo-mined.png">

      <div class="titulo">

        <h1>
          Centro Escolar Cantón El Norte
        </h1>

        <h2>
          Citatorio disciplinario
        </h2>

      </div>

      <img src="logo-escuela.png">

    </div>

    <div class="contenido">

      <p>
        Fecha:
        ${fechaActual}
      </p>

      <p>

        Por este medio se cita al responsable del estudiante:

      </p>

      <p>

        <strong>
          ${estudiante.nombre}
        </strong>

      </p>

      <p>

        Del grado:
        <strong>
          ${estudiante.grado}
        </strong>

      </p>

      <p>

        Para presentarse al centro escolar y dar seguimiento a la situación conductual del estudiante.

      </p>

      <p>

        Docente responsable:
        <strong>
          ${usuarioActual}
        </strong>

      </p>

      <div class="firma">

        <p>

          _______________________

        </p>

        <p>
          Firma docente
        </p>

      </div>

    </div>

  </body>

  </html>
  `;

  ventana.document.write(
  contenido
  );

  ventana.document.close();

  ventana.print();

}

/* =========================
   BOTÓN CITATORIO
========================= */

const btnCitatorio =

document.createElement(
"button"
);

btnCitatorio.innerText =
"Generar citatorio";

btnCitatorio.style.marginBottom =
"10px";

btnCitatorio.style.marginRight =
"10px";

/* =========================
   AGREGAR BOTÓN
========================= */

if(fichaSection){

  fichaSection.prepend(
  btnCitatorio
  );

}

/* =========================
   CLICK CITATORIO
========================= */

btnCitatorio.addEventListener(

"click",

function(){

  generarCitatorio();

});