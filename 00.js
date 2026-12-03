// ===============================
// 3D PROJECT CARD ANIMATION
// ===============================

const cards = document.querySelectorAll(".project-card");

cards.forEach((card) => {
    const image = card.querySelector(".project-image");

    card.addEventListener("mousemove", (event) => {
        if (window.matchMedia("(hover: none)").matches) return;

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        card.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-8px)
        `;

        image.style.transformStyle = "preserve-3d";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = `
            perspective(1000px)
            rotateX(0deg)
            rotateY(0deg)
            translateY(0px)
        `;
    });
});


// ===============================
// PROJECT CATEGORY FILTER
// ===============================

const filterButtons = document.querySelectorAll(".filter");
const projectCount = document.getElementById("projectCount");

function updateProjectCount() {
    const visibleCards = [...cards].filter(
        card => !card.classList.contains("hidden")
    );

    projectCount.textContent = String(visibleCards.length).padStart(2, "0");
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {

        // Remove active state from all buttons
        filterButtons.forEach(btn => btn.classList.remove("active"));

        // Activate selected button
        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        cards.forEach((card) => {
            const category = card.dataset.category;

            if (
                selectedCategory === "all" ||
                category === selectedCategory
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });

        updateProjectCount();
    });
});


// ===============================
// PROJECT PREVIEW MODAL
// ===============================

const modal = document.getElementById("projectModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalClose = document.getElementById("modalClose");

cards.forEach((card) => {

    card.addEventListener("click", () => {

        const title = card.dataset.title;
        const description = card.dataset.description;
        const image = card.dataset.image;

        modalTitle.textContent = title;
        modalDescription.textContent = description;
        modalImage.src = image;

        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});

function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);

// Close when clicking outside the popup
modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

// Close popup with Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeModal();
    }
});


// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const revealElements = document.querySelectorAll(
    ".project-card, .about-section, footer"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.1
});

revealElements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
});


// ===============================
// CURRENT YEAR
// ===============================

const year = new Date().getFullYear();

document.querySelector(".footer-bottom p").textContent =
    `© ${year} My Portfolio. All rights reserved.`;