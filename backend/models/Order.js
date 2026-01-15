export class Order {
  constructor(customerName, items) {
    this.customerName = customerName;
    this.date = new Date().toISOString();
    this.items = items || [];
  }

  validate() {
    const errors = [];
    
    if (!this.customerName || typeof this.customerName !== 'string' || this.customerName.trim() === '') {
      errors.push('Customer name is required and must be a non-empty string');
    }
    
    if (!Array.isArray(this.items) || this.items.length === 0) {
      errors.push('Order must contain at least one item');
    }
    
    if (Array.isArray(this.items)) {
      this.items.forEach((item, index) => {
        if (!item.productId || typeof item.productId !== 'string') {
          errors.push(`Item ${index + 1}: productId is required and must be a string`);
        }
        
        if (!item.quantity || typeof item.quantity !== 'number' || item.quantity <= 0) {
          errors.push(`Item ${index + 1}: quantity must be a positive number`);
        }
      });
    }
    
    return errors;
  }
}
