import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss']
})
export class CategoriesComponent implements OnInit {
  categories$: Observable<string[]> | undefined;

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.categories$ = this.productService.getCategories();
  }

  getCategoryImage(category: string): string {
    const images: any = {
      "electronics": "https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=600&auto=format&fit=crop",
      "jewelery": "https://images.unsplash.com/photo-1515562141207-7a88fb0ce33e?q=80&w=600&auto=format&fit=crop",
      "men's clothing": "https://images.unsplash.com/photo-1520975954732-35dd22299614?q=80&w=600&auto=format&fit=crop",
      "women's clothing": "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=600&auto=format&fit=crop"
    };
    return images[category] || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=600&auto=format&fit=crop";
  }
}
