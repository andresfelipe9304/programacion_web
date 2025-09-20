// de donde sale la informacion
var baseUrl = "https://pokeapi.co/api/v2";
var pokemonId = 1; // comienza con Bulbasaur

// funcionalidades
var btnCargar    = document.getElementById("btnCargar");
var btnSiguiente = document.getElementById("btnSiguiente");
var btnAnterior  = document.getElementById("btnAnterior");
var btnAleatorio = document.getElementById("btnAleatorio");
var btnBuscar    = document.getElementById("btnBuscar");
var txtId        = document.getElementById("txtId");
var contenedor   = document.getElementById("resultado");

// Construye la URL según la busqueda actual
function construirUrl(){
  return baseUrl + "/pokemon/" + pokemonId;
}

// Pone en mayus la primera letra
function cap(s){
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

// Pide el pokemon y lo muestra
function cargarDatos(){
  contenedor.innerHTML = "Cargando...";
  fetch(construirUrl())
    .then(function(respuesta){
      if(!respuesta.ok){ throw new Error("No encontrado"); }
      return respuesta.json();
    })
    .then(function(json){
      var nombre   = cap(json.name);
      var id       = json.id;
      var tipos    = json.types.map(function(t){ return cap(t.type.name); }).join(", ");
      var alturaM  = (json.height / 10).toFixed(1); // decímetros → metros
      var pesoKg   = (json.weight / 10).toFixed(1); // hectogramos → kg

      // Imagen 
      var imgUrl = (json.sprites.other &&
                    json.sprites.other["official-artwork"] &&
                    json.sprites.other["official-artwork"].front_default)
                    || json.sprites.front_default
                    || "https://placehold.co/220x220?text=Sin+imagen";

      var html = "";
      html += "<h3>#"+ id +" — " + nombre + "</h3>";
      html += "<p class='item'>Tipos: <strong>" + (tipos || "—") + "</strong></p>";
      html += "<p class='item'>Altura: <strong>" + alturaM + " m</strong></p>";
      html += "<p class='item'>Peso: <strong>" + pesoKg + " kg</strong></p>";
      html += "<img class='foto' src='" + imgUrl + "' alt='Imagen de " + nombre + "'>";
      html += "<p style='margin-top:10px; font-size:12px; color:#555;'>Fuente: pokeapi.co</p>";

      contenedor.innerHTML = html;
    })
    .catch(function(error){
      contenedor.innerHTML = "Error: " + error.message + ". Prueba otro ID.";
    });
}

// para moverse entre la pagina (navegar)
function siguiente(){
  pokemonId = pokemonId + 1;
  cargarDatos();
}
function anterior(){
  if(pokemonId > 1){
    pokemonId = pokemonId - 1;
    cargarDatos();
  }
}
function aleatorio(){
  // valor minimo, valor maximo
  var minimo = 1;
  var maximo = 1025;
  pokemonId = Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
  cargarDatos();
}
function buscarPorId(){
  var v = parseInt(txtId.value, 10);
  if(!isNaN(v) && v > 0){
    pokemonId = v;
    cargarDatos();
  } else {
    contenedor.innerHTML = "Ingresa un ID válido (número entero).";
  }
}

// Eventos
btnCargar.addEventListener("click", cargarDatos);
btnSiguiente.addEventListener("click", siguiente);
btnAnterior.addEventListener("click", anterior);
btnAleatorio.addEventListener("click", aleatorio);
btnBuscar.addEventListener("click", buscarPorId);

// cargarDatos();
