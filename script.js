
const API_URL = "http://127.0.0.1:5000";

function togglePassword(id){
    const input = document.getElementById(id);
    input.type = input.type === "password" ? "text" : "password";
}

document.getElementById("registerForm").addEventListener("submit", async (e)=>{
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const celular = document.getElementById("celular").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const correoRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const celularRegex = /^09\d{8}$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*@)(?=.*\.).+$/;

    document.getElementById("correoError").innerText = "";
    document.getElementById("celularError").innerText = "";
    document.getElementById("passwordError").innerText = "";
    document.getElementById("confirmError").innerText = "";

    let valido = true;

    if(!correoRegex.test(correo)){
        document.getElementById("correoError").innerText = "Correo inválido";
        valido = false;
    }

    if(!celularRegex.test(celular)){
        document.getElementById("celularError").innerText = "Debe iniciar en 09 y tener 10 dígitos";
        valido = false;
    }

    if(!passwordRegex.test(password)){
        document.getElementById("passwordError").innerText = "Debe tener una mayúscula, un número, un símbolo @ y un punto";
        valido = false;
    }

    if(password !== confirmPassword){
        document.getElementById("confirmError").innerText = "Las contraseñas no coinciden";
        valido = false;
    }

    if(!valido) return;

    const response = await fetch(API_URL + "/register", {
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            nombre,
            apellido,
            correo,
            celular,
            password
        })
    });

    const data = await response.json();
    alert(data.message);
});

document.getElementById("loginForm").addEventListener("submit", async (e)=>{
    e.preventDefault();

    const correo = document.getElementById("loginCorreo").value;
    const password = document.getElementById("loginPassword").value;

    const response = await fetch(API_URL + "/login", {
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            correo,
            password
        })
    });

    const data = await response.json();

    document.getElementById("mensaje").innerText = data.message;
});
