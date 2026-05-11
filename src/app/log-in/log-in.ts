import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RestaurantService } from '../restaurant-service';
import { Router, RouterLink } from '@angular/router';
import { environment } from '../../environments/environment.development';

@Component({
  selector: 'app-log-in',
  imports: [FormsModule, RouterLink],
  templateUrl: './log-in.html',
  styleUrl: './log-in.scss',
})
export class LogIn implements OnInit{
  router = inject(Router)
  private restaurantService = inject(RestaurantService)
  email = ''
  password = ''
  ngOnInit(): void {
    if(localStorage.getItem('accessToken')) this.router.navigate(['/'])
  }
signIn(){
  this.restaurantService.signIn({
    email:this.email,
    password:this.password
  }).subscribe({
    next: (data) => {
      console.log(data);
      
localStorage.setItem('accessToken',data.data.accessToken)
localStorage.setItem('email',this.email)
          if(localStorage.getItem('accessToken')){ window.location.href = '/'}
    }
  })
}


forgotPassword(){
  this.router.navigate(["/forgotPassword"])
}
}
