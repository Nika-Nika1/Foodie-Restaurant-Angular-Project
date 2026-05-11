import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RestaurantService } from '../restaurant-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-forgot-password',
  imports: [RouterLink,FormsModule],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.scss',
})
export class ForgotPassword {
  restaurantService = inject(RestaurantService)
email = ''
  forgotPassword(){
    this.restaurantService.forgotPassword(this.email).subscribe()
  }
}
