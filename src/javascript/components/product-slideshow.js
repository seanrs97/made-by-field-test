/*
  This file would usually be used to implement the functionality of the product slideshow component.
  This could include functionality such as slider arrows.
*/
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