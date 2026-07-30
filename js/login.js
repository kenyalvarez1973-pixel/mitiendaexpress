async function login(){

const email=document.getElementById("email").value;

const password=document.getElementById("password").value;

const mensaje=document.getElementById("mensaje");

const {data,error}=await supabaseClient.auth.signInWithPassword({

email,

password

});

if(error){

mensaje.innerHTML=error.message;

return;

}

window.location="tienda.html";

}


