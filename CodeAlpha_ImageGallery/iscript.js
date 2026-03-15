function filterImages(category) {
    const images = document.querySelectorAll(".gallery-item");

    images.forEach(img => {
        if (category === "all" || img.classList.contains(category)) {
            img.style.display = "block";
        } else {
            img.style.display = "none";
        }
    });
}


const fullImgBox = document.getElementById("fullImgBox");
const fullImg = document.getElementById("fullImg");
const closeBtn = document.getElementById("closeBtn");
const images = document.querySelectorAll(".gallery-item");

images.forEach(img => {
    img.addEventListener("click", () => {
        fullImgBox.style.display = "flex";
        fullImg.src = img.src;
    });
});

closeBtn.addEventListener("click", () => {
    fullImgBox.style.display = "none";
});

fullImgBox.addEventListener("click", (e) => {
    if (e.target !== fullImg) {
        fullImgBox.style.display = "none";
    }
});
