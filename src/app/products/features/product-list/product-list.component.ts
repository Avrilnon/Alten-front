import {Component, OnInit, inject, signal} from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Product } from "app/products/data-access/product.model";
import { ProductsService } from "app/products/data-access/products.service";
import { CartService } from "app/products/data-access/cart.service";
import { ProductFormComponent } from "app/products/ui/product-form/product-form.component";

// PrimeNG
import { DataViewModule } from 'primeng/dataview';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputNumberModule } from 'primeng/inputnumber';
import { TagModule } from 'primeng/tag';
import { RatingModule } from 'primeng/rating';

const emptyProduct: Product = {
  id: 0,
  code: "",
  name: "",
  description: "",
  image: "",
  category: "",
  price: 0,
  quantity: 0,
  internalReference: "",
  shellId: 0,
  inventoryStatus: "INSTOCK",
  rating: 0,
  createdAt: 0,
  updatedAt: 0,
};

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DataViewModule,
    CardModule,
    ButtonModule,
    DialogModule,
    InputNumberModule,
    TagModule,
    RatingModule,
    ProductFormComponent
  ],
})
export class ProductListComponent implements OnInit {
  private readonly productsService = inject(ProductsService);
  private readonly cartService = inject(CartService);

  products = this.productsService.products;
  quantityMap: { [productId: number]: number } = {};
  isDialogVisible = false;
  selectedProduct: Product | null = null;

  public isCreation = false;
  public readonly editedProduct = signal<Product>(emptyProduct);


  ngOnInit() {
    this.productsService.get().subscribe();
  }

  // Inventory status transformation
  getInventoryStatusLabel(status: string): string {
    const statusMap: { [key: string]: string } = {
      'INSTOCK': 'En stock',
      'LOWSTOCK': 'Stock faible',
      'OUTOFSTOCK': 'Rupture de stock'
    };
    return statusMap[status] || status;
  }

  addToCart(product: Product, quantity: number = 1) {
    this.cartService.addToCart(product, quantity);
  }

  viewDetails(product: Product) {
    // open details dialog, navigate, or display dialog
    console.log('View product details:', product);
    this.selectedProduct = product;
    this.isDialogVisible = true;
    // this.isDetailDialogVisible = true;
  }

  onUpdate(product: Product) {
    this.selectedProduct = { ...product };
    this.isCreation = false;
    this.isDialogVisible = true;
    this.editedProduct.set(product);
    this.selectedProduct = { ...product };
    this.isDialogVisible = true;
  }

  onDelete(product: Product) {
    if (confirm(`Voulez-vous vraiment supprimer "${product.name}" ?`)) {
      this.productsService.delete(product.id).subscribe();
    }
  }

  onCreate() {
    this.selectedProduct = null;
    this.isDialogVisible = true;
  }

  onSave(product: Product) {
    if (product.id) {
      this.productsService.update(product).subscribe();
    } else {
      this.productsService.create(product).subscribe();
    }
    this.isDialogVisible = false;
  }

  onCancel() {
    this.isDialogVisible = false;
  }
}
