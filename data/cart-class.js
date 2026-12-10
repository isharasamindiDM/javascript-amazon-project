class Cart {
  cartItems;
  #localStorageKey; //private property only can be accessed inside the class. to show the private property we use # before the property name


  constructor(localStorageKey) {
    this.#localStorageKey = localStorageKey;
    this.#loadFromStorage();
  } 

  #loadFromStorage() { //loadFromStorage() {} = shortcut for loadFromStorage: function() {}  => shorthand method definition syntax
    this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey)); //this.cartItems ==> this use instead of cart.cartItems => when we change the object name it not affect the code because we use this instead of cart.cartItems

    if (!this.cartItems) {
      this.cartItems = [{
      productId : 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity : 2,
      deliveryOptionId : '1'
    },{
      productId : '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity : 1,
      deliveryOptionId : '2'
    }];
    }
  }

  saveToStorage(){
    localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
  }

  addToCart(productId){
    let matchingItem;

      this.cartItems.forEach((cartItem) => {
        if(productId === cartItem.productId){
          matchingItem = cartItem;
        }
      });

      const quantitySelector = document.querySelector(
        `.js-quantity-selector-${productId}`
      );
      const quantity = Number(quantitySelector.value);


      if(matchingItem){
        matchingItem.quantity +=quantity;
      } else {
        this.cartItems.push({
        productId,
        quantity,
        deliveryOptionId:'1'
      });
      }

      this.saveToStorage();
  }

  removeFromCart (productId) {
    const newCart = [];

    this.cartItems.forEach((cartItem) => {
      if (cartItem.productId !== productId){
        newCart.push(cartItem);
      }
    });

    this.cartItems = newCart;

    this.saveToStorage();
  }

  updateDeliveryOption(productId, deliveryOptionId) {
    let matchingItem;

    this.cartItems.forEach((cartItem)=>{
      if (productId === cartItem.productId){
        matchingItem = cartItem;
      }
    });


    if (!matchingItem){
      return;
    }

    if (!validDeliveryOption(deliveryOptionId)) {
      return;
    }

    matchingItem.deliveryOptionId = deliveryOptionId;

    this.saveToStorage();
  }

  calculateCartQuantity(){
    let cartQuantity = 0;

    this.cartItems.forEach((cartItem) => {
      cartQuantity += cartItem.quantity;
    });

    return cartQuantity;
  }

  updateQuantity (productId, newQuantity) {
    let matchingItem;

    this.cartItems.forEach((cartItem) => {
      if (productId === cartItem.productId){
        matchingItem = cartItem;
      }
    });

    matchingItem.quantity = newQuantity;

    this.saveToStorage();
  }


}

const cart =new Cart('cart-oop');
const businessCart = new Cart('cart-business');

console.log(cart);
console.log(businessCart);

console.log(cart instanceof Cart);
console.log(businessCart instanceof Cart);














