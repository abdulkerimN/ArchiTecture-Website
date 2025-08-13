const navMenu = document.getElementById("nav-menu"),
    navToggle = document.getElementById("nav-toggle"),
    navClose = document.getElementById("nav-close")


//menu show

if (navToggle) {
    navToggle.addEventListener("click", () => {
        navMenu.classList.add("show-menu")
    })
}

// menu hidden
if (navClose) {
    navClose.addEventListener("click", () => {
        navMenu.classList.remove("show-menu")
    })
}

//remove menu
const navLink = document.querySelectorAll(".nav__link")

const linkAction = () => {
    const navMenu = document.getElementById("nav-menu")
        // nav links clicked then show menu removed
    navMenu.classList.remove("show-menu")
}

navLink.forEach(n => n.addEventListener("click", linkAction))

// swipper initialization

const swiperHome = new Swiper(".home__swiper", {
    loop: true,

    pagination: {
        el: ".swiper-pagination",
        type: "fraction",
        speed: 800,
        parallax: true,
        effect: "fade",

        formatFractionCurrent: (number) => { return "0" + number },
        formatFractionTotal: (number) => { return "0" + number },
    },

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});
































// // swipper initialization

// const swiper = new Swiper(" .swiper", {
//     // optional parameter
//     direction: "vertical",
//     loop: true,

//     // if we need for pagination
//     pagination: {
//         el: ".swiper-pagination",
//     },

//     // navigation arrows
//     navigation: {
//         nextEl: ".swiper-button-next",
//         prevEl: ".swiper-button-prev",
//     },

//     // for scroll bar
//     scrollbar: {
//         el: "swiper-scrollbar",
//     },
// });