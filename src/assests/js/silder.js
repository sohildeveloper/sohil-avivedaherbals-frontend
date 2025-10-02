var swiper = new Swiper(".mySwiper", {
      slidesPerView: 1,   // ek baar me kitne slide dikhe
      spaceBetween: 20,   // slides ke beech gap
      loop: true,         // infinite loop
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
       autoplay: {
      delay: 3000, // 3 second me slide change hoga
      disableOnInteraction: false, // user click/drag kare to bhi autoplay continue rahe
    },
    
    });



    $('.responsive').slick({
  dots: false,
  arrows: false, 
  infinite: true,
  autoplay:true,
  speed: 200,
  slidesToShow: 4,
  slidesToScroll: 4,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
        infinite: true,
        dots: true
      }
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
 
  ]
});