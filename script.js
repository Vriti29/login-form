document.getElementById("loginForm").addEventListener("submit", function(event){

event.preventDefault();

let email=document.getElementById("email").value.trim();

let password=document.getElementById("password").value.trim();

if(email===""){

alert("Email cannot be empty");

return;

}

let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!email.match(emailPattern)){

alert("Enter a valid email");

return;

}

if(password===""){

alert("Password cannot be empty");

return;

}

if(password.length<6){

alert("Password should be at least 6 characters");

return;

}

alert("Login Successful!");

});