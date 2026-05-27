class CartService {
    public items = [{
        id: 1,
        brand: 'apple',
        quantity: 5
    }, {
        id: 2,
        brand: 'samsung',
        quantity: 25
    }, {
        id: 3,
        brand: 'lego',
        quantity: 55
    }, {
        id: 4,
        brand: 'oki',
        quantity: 51
    }]

    public cartItems: Item[] = [];

    addItem(cartItem: Item) {
        this.cartItems.push(cartItem)
    }

    getItems(): number {
        return this.cartItems.length;
    }
}

class ProductComponent {
    constructor(private cartService: CartService) {

    }

    addItem(item: Item) {
        this.cartService.addItem(item)
    }
}
class CartSummaryComponent {
    constructor(private cartService: CartService) {

    }
    getItems() {
        console.log('items in the cart => ', this.cartService.getItems())
    }
}

const cartService = new CartService();
const productComponent = new ProductComponent(cartService);
const cartSummaryComponent = new CartSummaryComponent(cartService);
productComponent.addItem(cartService.items[0])
productComponent.addItem(cartService.items[1])
productComponent.addItem(cartService.items[2])

cartSummaryComponent.getItems();


interface Item {
    id: number,
    brand: string,
    quantity: number,
}