
// CERTIFICATE IMAGE PREVIEW

const certificateImages = document.querySelectorAll(".certificate-container img");

const imageModal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const closeModal = document.querySelector(".close-modal");

// Open image when clicked
certificateImages.forEach(function(image) {

    image.addEventListener("click", function() {

        imageModal.style.display = "flex";
        modalImage.src = image.src;

    });

});

// Close using X button
closeModal.addEventListener("click", function() {

    imageModal.style.display = "none";

});

// Close when clicking outside the image
imageModal.addEventListener("click", function(event) {

    if (event.target === imageModal) {
        imageModal.style.display = "none";
    }

});

// Close using ESC key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        imageModal.style.display = "none";
    }

});
