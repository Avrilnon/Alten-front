import { Product } from './product.model';

export interface CartItem {
  productId: number;
  quantity: number;
  // store a snapshot of the product so the cart display doesn't depend on live product list
  product: Product;
}
