import { ChangeDetectorRef, Component } from '@angular/core';
import { Product } from '../../common/product';
import { ProductService } from '../../services/product';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../../services/cart-service';
import { CartItem } from '../../common/cart-item';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
})
export class ProductDetails {

    product!: Product;

    constructor(private productService: ProductService, private route: ActivatedRoute, private cdr: ChangeDetectorRef, private cartService: CartService) {}

    ngOnInit(): void {
      this.route.paramMap.subscribe(() => {
        this.handleProductDetails();
      })
    }

    public handleProductDetails() {
      const prodId: number = +this.route.snapshot.paramMap.get("id")!;

      this.productService.getProduct(prodId).subscribe(
        (data) => {
          this.product = data;
          this.cdr.detectChanges();
        }
      )
    }

    addToCart() {
      const cartItem = new CartItem(this.product);
      this.cartService.addToCart(cartItem);
    }
}
