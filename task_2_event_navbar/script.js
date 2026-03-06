let menuBtn = document.getElementById("menuBtn");
let menuIcon = document.getElementById("menuIcon")

menuBtn.addEventListener("click", () => {
    if (menuIcon.classList.contains("navbar-toggler-icon")) {
        menuIcon.classList.remove("navbar-toggler-icon");
        menuIcon.innerHTML = '<i class="bi bi-x-lg text-white fs-4"></i>';
    }
    else{
        menuIcon.classList.add("navbar-toggler-icon");
        menuIcon.innerText = "";
    }
}
);