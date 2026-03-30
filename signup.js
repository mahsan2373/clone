function signup(){
  let user = document.getElementById("newUser").value;
  let pass = document.getElementById("newPass").value;

  if(user && pass){
    localStorage.setItem("user", user);
    alert("Account Created");
    window.location.href = "login.html";
  }
}