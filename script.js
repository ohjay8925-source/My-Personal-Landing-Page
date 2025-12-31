function toggleTheme() {
document.body.classList.toggle("dark-mode"); 

     var button =document.getElementById("themetoggle");
    
     if
    (document.body.classList.contains("dark-mode")
    ) {
          button.innerText = "Light Mode";
    } else {
             button.innerText = "Dark Mode";
    }
}

window.onload = function () {
    this.document.body.style.opacity = "1";
};

   