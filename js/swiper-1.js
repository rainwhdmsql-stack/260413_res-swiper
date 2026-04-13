window.addEventListener("load", () => {
  const visualSwiper = new Swiper(".visual-sw", {
    navigation: {
      nextEl: ".custom-next",
      prevEl: ".custom-prev",
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });

  // 상품리스트 스와이퍼
  const productSwiper = new Swiper(".itemSwiper", {
    loop: true,

    //   초기값 설정 모바일이 먼저 !!!!!!!
    slidesPerView: 1.3,
    spaceBetween: 10,

    //   스와이퍼 반응형 적용
    breakpoints: {
      // 브라우저 1024보다 클 때
      1024: {
        slidesPerView: 4.5,
        spaceBetween: 10,
      },
      768: {
        slidesPerView: 3.3,
        spaceBetween: 10,
      },
      480: {
        slidesPerView: 2.3,
        spaceBetween: 10,
      },
    },
  });

  //   상품리스트-2 스와이퍼
  const productSwiper2 = new Swiper(".itemSwiper2", {
    loop: true,

    //   초기값 설정 모바일이 먼저 !!!!!!!
    slidesPerView: 1,
    spaceBetween: 10,

    //   스와이퍼 반응형 적용
    breakpoints: {
      // 브라우저 1024보다 클 때
      1024: {
        slidesPerView: 3.5,
        spaceBetween: 10,
      },
      768: {
        slidesPerView: 2.3,
        spaceBetween: 10,
      },
      480: {
        slidesPerView: 1.3,
        spaceBetween: 10,
      },
    },
  });
});
