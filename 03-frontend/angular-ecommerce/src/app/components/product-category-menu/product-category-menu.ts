import { ChangeDetectorRef, Component } from '@angular/core';
import { ProductCategory } from '../../common/product-category';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-product-category-menu',
  standalone: false,
  templateUrl: './product-category-menu.html',
})
export class ProductCategoryMenu {
  productCategories: ProductCategory[] = [];

  constructor(private productService: ProductService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.listProductCategories();
  }

  listProductCategories() {
    this.productService.getProductCategories().subscribe(
      (data) => {
        this.productCategories = data;
        this.cdr.detectChanges();
    }
    )
  }
}
