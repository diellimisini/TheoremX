let txt1 = document.getElementById("txt");
let password1 = document.getElementById("password");
let btn1 = document.getElementById("btn");

btn1.addEventListener("click", () => {
    if(txt1.value === "admin" && password1.value === "admin123"){
        alert("Login successful!");
    }else{
        alert("Invalid secret code or password. Access Denied.");
    }
})
    
