export const products = [];
export const orders = [];

let productIdCounter = 1;
let orderIdCounter = 1;

export const generateProductId = () => productIdCounter++;
export const generateOrderId = () => orderIdCounter++;
