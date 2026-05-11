import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RestaurantService } from '../restaurant-service';
import { environment } from '../../environments/environment.development';

@Component({
  selector: 'app-verify',
  imports: [FormsModule],
  templateUrl: './verify.html',
  styleUrl: './verify.scss',
})
export class Verify implements OnInit {
private restaurantService = inject(RestaurantService)
email = localStorage.getItem('email')!
code = ''
private router = inject(Router)
verify(){
  console.log(this.email);
  console.log(this.code);
  
  
  this.restaurantService.getVerified(this.email,this.code).subscribe({
    next:(response)=>{
     console.log(response);
     if(response.data.accessToken){
      let accessToken = response.data.accessToken 
      localStorage.setItem('accessToken',accessToken)
      if(localStorage.getItem('accessToken')){ window.location.href = '/'}
     }
     
    },
    error:(err) => {
      console.log(err);
      
    }
  })
}
ngOnInit(): void {

  if(!localStorage.getItem('registerToken')) this.router.navigate(['/register'])
  if(localStorage.getItem('accessToken')) this.router.navigate(["/"])



}


}
