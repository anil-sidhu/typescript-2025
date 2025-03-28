declare class OrderInfo {
    readonly name: string;
    readonly price: number;
    deliveryStatus: string;
    constructor(name: string, price: number, deliveryStatus: string);
    updateDeliveryStatus(): void;
    updateName(): void;
}
declare var order1: OrderInfo;
