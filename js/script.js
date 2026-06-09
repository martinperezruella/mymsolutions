// MENÚ CELULAR

function mostrarMenu(){

let menu = document.getElementById("menu");

menu.classList.toggle("activo");

}





// WHATSAPP FORMULARIO

function enviarWhatsApp(){


let nombre = document.getElementById("nombre").value;

let telefono = document.getElementById("telefono").value;

let servicio = document.getElementById("servicio").value;

let mensaje = document.getElementById("mensaje").value;



let texto = 
"Hola, quiero solicitar información.%0A%0A" +
"Nombre: " + nombre + "%0A" +
"Teléfono: " + telefono + "%0A" +
"Servicio: " + servicio + "%0A" +
"Consulta: " + mensaje;



let numero = "542914610418";


let url =
"https://wa.me/" + numero + "?text=" + texto;



window.open(url,"_blank");


}