import { Component,inject, OnInit } from '@angular/core';
import { RestaurantService } from '../restaurant-service';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';


@Component({
  selector: 'app-register',
  imports: [FormsModule,RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  private restaurantService = inject(RestaurantService)
  private router =  inject(Router)
  firstName = ''
  lastName = ''
  email = ''
  password = ''
  register(){
   this.restaurantService.register({
    firstName:this.firstName,
    lastName:this.lastName,
    email:this.email,
    password:this.password
  }).subscribe({
    next:(response) => {
      console.log(response);
      localStorage.setItem('email',this.email)
      localStorage.setItem('registerToken', response.data.token)
      if(response.data.token){
        console.log("succsses");
        

        if(localStorage.getItem('registerToken')){
          this.router.navigate(['/verify'])
        }
      }
    }


  })
  }

}
