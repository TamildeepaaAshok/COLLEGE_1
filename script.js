// Department Tabs
function showDept(deptId) {
    let contents = document.querySelectorAll(".tab-content");
    let buttons = document.querySelectorAll(".tab-btn");

    contents.forEach(content => content.classList.remove("active"));
    buttons.forEach(btn => btn.classList.remove("active"));

    document.getElementById(deptId).classList.add("active");
    event.target.classList.add("active");
}

// Admission Form
document.getElementById("admissionForm")
.addEventListener("submit", function(e){
    e.preventDefault();
    alert("Your inquiry has been submitted successfully!");
});

// Image Carousel
let images = [
    "https://images.unsplash.com/photo-1588072432836-e10032774350",
    "https://images.unsplash.com/photo-1523050854058-8df90110c9f1",
    "https://images.unsplash.com/photo-1509062522246-3755977927d7"
];

let currentIndex = 0;

function showImage(index) {
    document.getElementById("carouselImage").src = images[index];
}

function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
}

function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
}
