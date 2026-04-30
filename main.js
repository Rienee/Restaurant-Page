const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
});

document.querySelectorAll(".section__container, .menu__card, .about__container")
.forEach(el => observer.observe(el));


const swiper = new Swiper(".swiper", {
    slidesPerView: "auto",
    spaceBetween: 30,
});

document.addEventListener("DOMContentLoaded", () => {

    const toggleBtn = document.querySelector(".toggle_btn");
const dropdownMenu = document.querySelector(".dropdown_menu");

toggleBtn.onclick = () => {
    dropdownMenu.classList.toggle("open");
};
document.querySelectorAll(".dropdown_menu a").forEach(link => {
    link.onclick = () => {
        dropdownMenu.classList.remove("open");
    };
});

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });

sections.forEach(section => {
    observer.observe(section);
});

window.addEventListener("scroll", () => {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

    const openBooking = document.getElementById("openBooking");
   
});

