import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './shared/components/navbar.component';
import { FooterComponent } from './shared/components/footer.component';
import { ProductCardComponent } from './shared/components/product-card.component';
import { HomeComponent } from './pages/home.component';
import { ShopComponent } from './pages/shop.component';
import { ProductDetailComponent } from './pages/product-detail.component';
import { CategoriesComponent } from './pages/categories.component';
import { OffersComponent } from './pages/offers.component';
import { BlogComponent } from './pages/blog.component';
import { ContactComponent } from './pages/contact.component';
import { CartComponent } from './pages/cart.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    ProductCardComponent,
    HomeComponent,
    ShopComponent,
    ProductDetailComponent,
    CategoriesComponent,
    OffersComponent,
    BlogComponent,
    ContactComponent,
    CartComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    CommonModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
