import finsweetConfigs from '@finsweet/eslint-config';
import globals from 'globals';

export default [
  ...finsweetConfigs,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        $: 'readonly',
        jQuery: 'readonly',
        Swiper: 'readonly',
        gsap: 'readonly',
        ScrollTrigger: 'readonly',
        ScrollSmoother: 'readonly',
        SplitText: 'readonly',
        swipers: 'writable',
      },
    },
  },
];
