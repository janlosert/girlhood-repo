import { initSwipers } from './utils/swiper-init';

// Sample data for swiperInstances, specific to this page
const swiperInstances = [
  [
    '.feature_edu-scene',
    '.swiper.is-feature-edu',
    'education',
    {
      slidesPerView: 1,
      spaceBetween: 0,
      speed: 600,
      loop: true,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      allowTouchMove: true,
    },
    'all',
  ],
];

$(document).ready(function () {
  initSwipers(swiperInstances);
});
