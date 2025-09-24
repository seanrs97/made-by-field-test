export default (() => {
  if (!customElements.get('product-slideshow')) {
    customElements.define(
      'product-slideshow',
      class ProductSlideshow extends HTMLElement {
        constructor() {
          super();
        }

        connectedCallback() {
          this.addEventListeners();
        }
        
        addEventListeners() {
          
        }
      }
    );
  }
})();