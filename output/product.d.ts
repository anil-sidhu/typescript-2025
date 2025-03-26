declare class Product {
    private name;
    protected price: number;
    pId: number;
    inCart: boolean;
    isOrdered: boolean;
    constructor(name: string, price: number, pid: number);
    addToCart(): void;
    buyProduct(): string;
}
declare class Order extends Product {
    constructor();
    getPrice(): number;
}
declare var product: Product;
declare var order: Order;
