import {cart, removeFromCart, calculateCartQuantity, updateQuantity, updateDeliveryOption} from '../../data/cart.js';
import { products , getProduct} from '../../data/products.js';
import { formatCurrency } from '../Utils/money.js';
import {deliveryOptions, getDeliveryOption, calculateDeliveryDate} from '../../data/deliveryOption.js';
import { renderPaymentSummary } from './paymentSummary.js';
import {renderCheckoutHeader} from './checkoutHeader.js';

export function renderOrderSummary() {

  let cartSummaryHtml = '';

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;
    const matchingProduct = getProduct(productId);

    if (!matchingProduct) {
      return;
    }

    const deliveryOptionId = cartItem.deliveryOptionId;

    let deliveryOption = getDeliveryOption(deliveryOptionId);

    
    const dateString = calculateDeliveryDate(deliveryOption);

    cartSummaryHtml +=`
      <div class="cart-item-container 
      js-cart-item-container
        js-cart-item-container-${matchingProduct.id}">
        <div class="delivery-date">
          Delivery date: ${dateString}
        </div>

        <div class="cart-item-details-grid">
          <img class="product-image"
            src="${matchingProduct.image}">

          <div class="cart-item-details">
            <div class="product-name js-product-name-${matchingProduct.id}">
              ${matchingProduct.name}
            </div>
            <div class="product-price js-product-price-${matchingProduct.id}">
            $${formatCurrency(matchingProduct.priceCents)}
            </div>
            <div class="product-quantity
            js-product-quantity-${matchingProduct.id}">
              <span>
                Quantity: <span class="quantity-label js-quantity-label-${matchingProduct.id}">${cartItem.quantity}</span>
              </span>
              <input class="quantity-input js-quantity-input-${matchingProduct.id}">
              <span class="update-quantity-link link-primary js-update-link" data-product-id="${matchingProduct.id}">
                Update
              </span>
              <span class="save-quantity-link link-primary js-save-link"
                data-product-id="${matchingProduct.id}">
                Save
              </span>
              <span class="delete-quantity-link link-primary js-delete-link js-delete-link-${matchingProduct.id}" data-product-id="${matchingProduct.id}">
                Delete
              </span>
            </div>
          </div>

          <div class="delivery-options js-delivery-options">
            <div class="delivery-options-title">
              Choose a delivery option:
            </div>
            ${deliveryOptionsHTML(matchingProduct, cartItem)}
          </div>
        </div>
      </div>
    `;
    
  });

  function updateCheckoutQuantity() {

    const cartQuantity = calculateCartQuantity();

    document.querySelector('.js-return-to-home-link')
      .innerHTML = `${cartQuantity} items`;  
        
  }

  function deliveryOptionsHTML(matchingProduct, cartItem) {
    let html = '';

    deliveryOptions.forEach((deliveryOption)=>{
      
      const dateString = calculateDeliveryDate(deliveryOption);

      const priceString = deliveryOption.priceCents 
        === 0
        ? 'FREE Shipping'
        : `$${formatCurrency(deliveryOption.
        priceCents)} - Shipping`;

      const isChecked = deliveryOption.id === cartItem.deliveryOptionId
        
      html += `
      <div class="delivery-option
        js-delivery-option-${matchingProduct.id}-${deliveryOption.id}"
        data-product-id="${matchingProduct.id}"
        data-delivery-option-id="${deliveryOption.id}">
        <input type="radio" 
          ${isChecked ? 'checked' : ''}
          class="delivery-option-input
          js-delivery-option-input-${matchingProduct.id}-${deliveryOption.id}"
          name="delivery-option-${matchingProduct.id}">
        <div>
          <div class="delivery-option-date">
            ${dateString}
          </div>
          <div class="delivery-option-price">
            ${priceString}
          </div>
        </div>
      </div>
      `
    });
    return html;
  }


  document.querySelector('.js-order-summary').innerHTML = cartSummaryHtml;
  updateCheckoutQuantity();

    document.querySelectorAll('.js-delete-link')
      .forEach((link) => {
        link.addEventListener('click', () => {
          const productId = link.dataset.productId;
          console.log(productId);
          removeFromCart(productId);
          
          renderCheckoutHeader();
          renderOrderSummary();
          renderPaymentSummary();
          
        });
      });

      document.querySelectorAll('.js-update-link')
        .forEach((link) => {
          link.addEventListener('click', () => {
            const productId = link.dataset.productId;
            
            //class list
            const container = document.querySelector(
              `.js-cart-item-container-${productId}`
            );
            container.classList.add('is-editing-quantity');
            
          });
        });

        document.querySelectorAll('.js-save-link')
          .forEach((link) => {
            link.addEventListener('click', ()=>{
              const productId = link.dataset.productId;

              const quantityInput = document.querySelector(
                `.js-quantity-input-${productId}`
              );
              const newQuantity = Number(quantityInput.value);

              if (newQuantity <= 0 || newQuantity >= 1000) {
                alert('Quantity must be at least 1 and less than 1000');
                return;
              }
              updateQuantity(productId, newQuantity);

              const container = document.querySelector(
                `.js-cart-item-container-${productId}`
              );
              container.classList.remove('is-editing-quantity');

              const quantityLabel = document.querySelector(
                `.js-quantity-label-${productId}`
              );
              quantityLabel.innerHTML = newQuantity;

              renderCheckoutHeader();
              renderOrderSummary();
              renderPaymentSummary();
            });
          });

          document.querySelectorAll('.delivery-option')
            .forEach((element) => {
              element.addEventListener('click', () => {
                const {productId, deliveryOptionId} = element.dataset;
                updateDeliveryOption(productId, deliveryOptionId);
                renderOrderSummary();
                renderPaymentSummary();
              });
            });
}
