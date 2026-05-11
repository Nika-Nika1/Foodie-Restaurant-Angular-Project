import { Component, effect, inject,OnInit,signal } from '@angular/core';
import { RestaurantService } from '../restaurant-service';
import { toSignal } from '@angular/core/rxjs-interop';
import { Basket, Product } from '../restaurant-interface';
import { Router, RouterLink, RouterOutlet } from "@angular/router";
import { Contact } from "../contact/contact";
import { CurrencyPipe } from '@angular/common';
import { Navigation } from "../navigation/navigation";

@Component({
  selector: 'app-cart',
  imports: [RouterLink, Contact, CurrencyPipe, Navigation],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart implements OnInit{
  private restaurantService = inject(RestaurantService)
  private router = inject(Router)
  cart = toSignal<Basket>(this.restaurantService.getCart())
  cartItems = signal<Basket[]>([])
  constructor(){
    effect(() => {
      let data = this.cart()
      if(data){
        this.cartItems.set(data.data.items)
  }
    })
  }
  log(){
    console.log(this.cart())
    
  }
  picture = localStorage.getItem('img')
  ngOnInit(): void {
    console.log(localStorage.getItem('accessToken'));
    
    if(!localStorage.getItem('accessToken')) this.router.navigate(['/'])
  }
increment(product:any){
product.quantity++
this.restaurantService.changeQuantity(product.id,product.quantity).subscribe()
}
dicrement(product : any){
  if(product.quantity > 1){
product.quantity--
  }
  this.restaurantService.changeQuantity(product.id,product.quantity).subscribe()
}

deleteProduct(product:any){
this.restaurantService.deleteProduct(product.id).subscribe({
  next: () => {
  this.cartItems.update(items => items.filter(item => item.id !== product.id))
  }
})
}

  checkOut(){
    this.restaurantService.checkout().subscribe({
      next: () => {
        this.cartItems.update(items =>items.filter(item => item.id !== item.id) )
      }
    })
  }

  get subtotal(){
    return this.cartItems().reduce((sum,product) => sum + (product.product.price * product.quantity), 0)
  }

  get tax(){
    return this.subtotal * 0.10
  }
  get total(){
    return this.subtotal + this.tax
  }
}

