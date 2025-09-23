export default (() => {
  if (!customElements.get('product-slideshow')) {
    customElements.define(
      'product-slideshow',
      class ProductSlideshow extends HTMLElement {
        constructor() {
          super();
        }

        connectedCallback() {
          console.log('hello there, i have awoken');
          console.info('Product slideshow component has been initialised on the page.');
        }
      }
    );
  }
})();