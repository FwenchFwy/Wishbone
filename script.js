const nav = document.querySelector(".nav")

window.addEventListener("load", function () {
    nav.classList.add("nav--visible")
});

// const links = document.querySelectorAll(".nav__link");

// links.forEach(link => {
//     link.addEventListener("click", () => {
//         links.forEach(item => {
//             item.classList.remove("nav__link--active");
//         });

//         link.classList.add("nav__link--active");
//     });
// });

const links = document.querySelectorAll("nav__link");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        link.forEach(function (item) {
            item.classList.remove("nav__link--active")
        })

        item.classList.add("nav__link--active")
    })
})







const background = document.querySelector('.header__background');
const button = document.querySelector('.header__next')

const images = [
    '/images/IMAGE.jpg',
    '/images/IMAGE-2.jpg',
    '/images/IMAGE-3.jpg',
    '/images/IMAGE-4.jpg'
]

let currentImage = 0;

button.addEventListener("click", () => {
    currentImage++;

    if (currentImage >= images.length) {
        currentImage = 0;
    }

    background.style.backgroundImage = `url(${images[currentImage]})`
})


// HW




// let lastScroll = 0;

// window.addEventListener("scroll", () => {
//     const currentScroll = window.scrollY;

//     if (currentScroll > lastScroll && currentScroll > 100) {
//         nav.classList.add("nav--hidden");
//     } else {
//         nav.classList.remove("nav--hidden");
//     }

//     lastScroll = currentScroll;
// });

let lastScroll = 0;

window.addEventListener("scroll", () => {
    const currentScroll = window.scrollY; // ?

    if (currentScroll > lastScroll && currentScroll > 100) {
        nav.classList.add("nav--hidden");
    } else {
        nav.classList.remove("nav--hidden");
    }

    lastScroll = currentScroll
})

// next one

// window.addEventListener("scroll", () => {
//     if (window.scrollY > 50) {
//         nav.classList.add("nav--scrolled");
//     } else {
//         nav.classList.remove("nav--scrolled");
//     }
// });

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        nav.classList.add("nav--scrolled");
    } else {
        nav.classList.remove("nav--scrolled");
    }
})

// neeeeext

// const logo = document.querySelector(".nav__logo");

// logo.addEventListener("mouseenter", () => {
//     logo.classList.add("logo--hover");
// });

// logo.addEventListener("mouseleave", () => {
//     logo.classList.remove("logo--hover");
// });

const logo = document.querySelector(".nav__logo");

logo.addEventListener("mouseenter", () => {
    logo.classList.add("logo--hover");
});

logo.addEventListener("mouseleave", () => {
    logo.classList.remove("logo--hover");
});



// our firm

// const revealElements = document.querySelectorAll("[data-reveal]");

// const observer = new IntersectionObserver(
//     (entries, observer) => {
//         entries.forEach((entry) => {
//             if (entry.isIntersecting) {
//                 entry.target.classList.add("is-visible");

//                 // Анимируем элемент только один раз
//                 observer.unobserve(entry.target);
//             }
//         });
//     },
//     {
//         threshold: 0.15,
//         rootMargin: "0px 0px -40px 0px"
//     }
// );

// revealElements.forEach((element) => {
//     observer.observe(element);
// });

const revealElements = document.querySelectorAll("[data-reveal]");

const observer = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) =>{
            if (entry.isIntersecting){
                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px"
    }
);

revealElements.forEach((element) => {
    observer.observe(element)
})