import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RestaurantService } from '../restaurant-service';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment.development';

@Component({
  selector: 'app-log-in',
  imports: [FormsModule],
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
localStorage.setItem('accessToken',data.data.accessToken)
          if(localStorage.getItem('accessToken')){ window.location.href = '/'}
    }
  })
}
}
