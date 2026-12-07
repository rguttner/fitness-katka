let imgList = document.querySelectorAll(".recepty-grid div a img");

imgList.forEach(function (item) {
    item.addEventListener("mouseenter", function (event) {
        item.style.opacity = "100%";
        item.style.scale = "1.02";
        item.style.background = "none";
        item.style.transition = "0.5s";
    })

    item.addEventListener("mouseleave", function (event) {
        item.style.opacity = "75%";
        item.style.scale = "1";
        item.style.background = "#000000";
        item.style.transition = "0.5s";
    })
})