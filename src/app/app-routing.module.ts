import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { ShopComponent } from './pages/shop.component';
import { ProductDetailComponent } from './pages/product-detail.component';
import { CategoriesComponent } from './pages/categories.component';
import { OffersComponent } from './pages/offers.component';
import { BlogComponent } from './pages/blog.component';
import { ContactComponent } from './pages/contact.component';
import { CartComponent } from './pages/cart.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'shop', component: ShopComponent },
  { path: 'shop/:id', component: ProductDetailComponent },
  { path: 'categories', component: CategoriesComponent },
  { path: 'categories/:category', component: ShopComponent },
  { path: 'offers', component: OffersComponent },
  { path: 'blog', component: BlogComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'cart', component: CartComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }

