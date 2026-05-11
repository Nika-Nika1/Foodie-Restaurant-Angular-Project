import { Component, inject, OnInit, signal,} from '@angular/core';
import { RouterLink, RouterLinkWithHref, RouterOutlet } from '@angular/router';
import { RestaurantService } from '../restaurant-service';
import { Product } from '../restaurant-interface';
import { Contact } from '../contact/contact';
import { CurrencyPipe } from '@angular/common';
import { Navigation } from "../navigation/navigation";

@Component({
  selector: 'app-home',
  imports: [RouterLink, RouterLinkWithHref, RouterOutlet, Contact, CurrencyPipe, Navigation],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit{
  private restaurantService = inject(RestaurantService)
products = signal<Product[]>([])
  ngOnInit(): void {
    this.restaurantService.getProducts().subscribe({
      next:(data) => {
        this.products.set(data.data.products)
        console.log(this.products());
        
        
      },
      error:(err) => {
        console.error("ES ERORIA MEGOBARO GADAAMOWME" + err.message);
        
      }
    })
  }

  addProuct(product:any){
    this.restaurantService.addProduct(product.id,1).subscribe()
    

    
  }
token = localStorage.getItem('accessToken')
}
