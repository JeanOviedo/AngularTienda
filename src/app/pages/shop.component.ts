import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';
import { Observable, combineLatest, map, startWith, switchMap } from 'rxjs';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-shop',
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.scss']
})
export class ShopComponent implements OnInit {
  products: Product[] = [];
  categories$: Observable<string[]> | undefined;
  selectedCategory: string = 'all';
  loading = true;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.categories$ = this.productService.getCategories();

    this.route.params.pipe(
      switchMap(params => {
        const category = params['category'];
        this.selectedCategory = category || 'all';
        this.loading = true;

        if (category) {
          return this.productService.getProductsByCategory(category);
        } else {
          return this.productService.getProducts();
        }
      })
    ).subscribe({
      next: (products) => {
        this.products = products;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching products', err);
        this.loading = false;
      }
    });
  }
}
