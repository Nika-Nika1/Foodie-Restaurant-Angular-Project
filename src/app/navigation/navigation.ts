import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { RestaurantService } from '../restaurant-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-navigation',
  imports: [RouterLink,FormsModule],
  templateUrl: './navigation.html',
  styleUrl: './navigation.scss',
})
export class Navigation implements OnInit {
  token = localStorage.getItem('accessToken')
  private restaurantService = inject(RestaurantService)
  private router = inject(Router)
ngOnInit(): void {
  this.getUser()
}
  img = ''
  
  async getUser(){
    let user = await this.restaurantService.getUser();
    this.img = user.data.picture;
  }

  goProfile(){
    this.router.navigate(["/profile"])
  }
}
