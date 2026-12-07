let burger = document.querySelector(".burger");
let navLinks = document.querySelector(".nav-links");
let navLinksLi = document.querySelector(".nav-links li");
let navLinksLiA = document.querySelectorAll(".nav-links li a");

burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    navLinks.classList.toggle("active");
    navLinksLi.classList.toggle("active");
    navLinksLiA.forEach(function (item) {
        item.classList.toggle("active");
    })
})