import {
  makeObservable,
  observable,
  action,
  computed,
  runInAction,
} from "mobx";

class CartStore {
  cart = [];

  constructor() {
    makeObservable(this, {
      cart: observable,
      addToCart: action,
      cartCount: computed,
      totalPrice: computed,
    });
    const saved = JSON.parse(sessionStorage.getItem("cart"));
    if (Array.isArray(saved)) {
      runInAction(() => {
        this.cart = saved;
      });
    }
  }

  addToCart(product) {
    this.cart = [...this.cart, product];
    sessionStorage.setItem("cart", JSON.stringify(this.cart));
  }

  get cartCount() {
    return this.cart.length;
  }

  get totalPrice() {
    return this.cart.reduce((sum, p) => sum + p.price, 0);
  }
}

export const cartStore = new CartStore();
