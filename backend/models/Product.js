export class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  validate() {
    const errors = [];
    
    if (!this.name || typeof this.name !== 'string' || this.name.trim() === '') {
      errors.push('Product name is required and must be a non-empty string');
    }
    
    if (this.price === undefined || this.price === null) {
      errors.push('Product price is required');
    }
    
    if (typeof this.price !== 'number' || this.price < 0) {
      errors.push('Product price must be a non-negative number');
    }
    
    return errors;
  }
}
