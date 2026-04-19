console.log("School website loaded");
function openImage(img) {
    document.getElementById("popup").style.display = "block";
    document.getElementById("popup-img").src = img.src;
}

function closeImage() {
    document.getElementById("popup").style.display = "none";
}
let currentIndex = 0;
let currentCategory = "";

// Image collections
const images = {
    annual: [
        "images/gallery/Annual Function/annual1.jpeg",
        "images/gallery/Annual Function/annual2.jpeg",
        "images/gallery/Annual Function/annual3.jpeg",
        "images/gallery/Annual Function/annual4.jpeg",
        "images/gallery/Annual Function/annual5.jpeg",
        "images/gallery/Annual Function/annual6.jpeg",
        "images/gallery/Annual Function/annual7.jpeg",
        "images/gallery/Annual Function/annual8.jpeg", 
        "images/gallery/Annual Function/annual9.jpeg",
        "images/gallery/Annual Function/annual10.jpeg",
        "images/gallery/Annual Function/annual11.jpeg",  
        "images/gallery/Annual Function/annual12.jpeg",
        "images/gallery/Annual Function/annual13.jpeg"  
    ],  
    school: [
        "images/gallery/School Premises/school1.jpeg",
        "images/gallery/School Premises/school2.jpeg",
        "images/gallery/School Premises/school3.jpeg",
        "images/gallery/School Premises/school4.jpeg",
        "images/gallery/School Premises/school5.jpeg",
    ]
};

// Open image
function openImage(index, category) {
    currentIndex = index;
    currentCategory = category;
    document.getElementById("popup").style.display = "block";
    showImage();
}

// Show image
function showImage() {
    let img = document.getElementById("popup-img");
    let caption = document.getElementById("caption");

    img.src = images[currentCategory][currentIndex];
    caption.innerText = "Image " + (currentIndex + 1);
}

// Next / Previous
function changeImage(step) {
    currentIndex += step;

    if (currentIndex < 0)
        currentIndex = images[currentCategory].length - 1;

    if (currentIndex >= images[currentCategory].length)
        currentIndex = 0;

    showImage();
}

// Close popup
function closeImage() {
    document.getElementById("popup").style.display = "none";
}

// Keyboard support
document.addEventListener("keydown", function(e) {
    if (document.getElementById("popup").style.display === "block") {
        if (e.key === "ArrowRight") changeImage(1);
        if (e.key === "ArrowLeft") changeImage(-1);
        if (e.key === "Escape") closeImage();
    }
});