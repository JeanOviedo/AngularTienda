import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';
import { Observable, map } from 'rxjs';

@Component({
  selector: 'app-offers',
  templateUrl: './offers.component.html',
  styleUrls: ['./offers.component.scss']
})
export class OffersComponent implements OnInit {
  offerProducts$: Observable<Product[]> | undefined;

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    // Simulate offers by filtering products with rating count > 300 or price < 50
    this.offerProducts$ = this.productService.getProducts().pipe(
      map(products => products.filter(p => p.rating.count > 300 || p.price < 50))
    );
  }
}
