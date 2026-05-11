
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../environments/environment.development';
import { ChangePassword, editUser, Login, Register } from './restaurant-interface';
import { firstValueFrom, tap } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class RestaurantService {
  apiUrl = environment.baseUrl
  router = inject(Router)
  private headers = new HttpHeaders().set('X-API-KEY',`${environment.apiKey}`)
  private get header_cart(){
   return new HttpHeaders({
    'Authorization':`Bearer ${environment.bearerToken}`,
    'X-API-KEY': environment.apiKey
  })
}
  private http = inject(HttpClient)

  getProducts(){
    return this.http.get<any>(this.apiUrl+ 'products?Take=6',{headers:this.headers})
  }

  getCart(){
    return this.http.get<any>(this.apiUrl + 'cart',{headers:this.header_cart})
    
  }

 changeQuantity(itemId:number,quantity:number){
  return this.http.put<any>(this.apiUrl + 'cart/edit-quantity',
    {itemId,quantity},
    {headers:this.header_cart}
  )
 }

 deleteProduct(id:number){
  return this.http.delete<any>(this.apiUrl + `cart/remove-from-cart/${id}`,{headers:this.header_cart})
 }

 addProduct(productId:number, quantity:number){
  return this.http.post<any>(this.apiUrl + 'cart/add-to-cart',{productId,quantity},{headers:this.header_cart})
 }

 checkout(){
  return this.http.post<any>(this.apiUrl + 'cart/checkout?Take=1',null,{headers:this.header_cart})
 }
 register(body:Register){
  return this.http.post<any>(this.apiUrl + 'auth/register',body,{headers:this.headers})
 }
 signIn(body:Login){
return this.http.post<any>(this.apiUrl + 'auth/login',body,{headers:this.headers}).pipe(
  tap((response:any) =>{
    console.log(response);
    
    let Token = response.data.accessToken
    localStorage.setItem('accessToken',Token)
    
  } )
)
 }

 getVerified(email:string,code:string){
  return this.http.put<any>(this.apiUrl + 'auth/verify-email', {email,code},{headers:this.headers})

 }

 ChangePassword(body:ChangePassword){
  return this.http.put<any>(this.apiUrl + 'users/change-password', body,{headers:this.header_cart})
 }

 editUser(body:editUser){
  return this.http.put<any>(this.apiUrl + 'users/edit',body,{headers:this.header_cart})
 }

 getUser() : Promise<any>{
  return firstValueFrom (
    this.http.get<any>(this.apiUrl + 'users/profile',{headers:this.header_cart})
  )
 }

 deleteUser(){
  return this.http.delete<any>(this.apiUrl + 'users/delete',{headers:this.header_cart})
 }
 forgotPassword(email:string){
  return this.http.post<any>(this.apiUrl + 'forgot-password/'+ email,{headers:this.header_cart})
 }
}
