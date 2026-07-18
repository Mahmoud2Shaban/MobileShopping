// Swiper JS Initialization
var swiper = new Swiper(".slide-swp", {
    pagination: {
        el: ".swiper-pagination",
        dynamicBullets: true,
        clickable: true,
    },
    autoplay: {
        delay: 2500,
        // disableOnInteraction: false,
    },
    loop: true,
});


// Swiper Slide Products
// Swiper JS Initialization
var swiper = new Swiper(".slide_product", {
    slidesPerView: 5, // 5 slide 
    spaceBetween:20, // space 20
    autoplay: {
        delay: 2500,
    },
    navigation:{
        nextEl:".swiper-button-next",
        prevEl:".swiper-button-prev",
    },
    loop: true,

});
