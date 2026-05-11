export interface Product{
    id:number
    name:string
    price:number
    nuts:boolean
    image:string
    vegetarian:boolean
    spiciness:number
    categoryId:number
    description:string
    rate:number
    data:Data
}

export interface Basket{
    quantity:number
    price:number
    product:Product
    id:number
    data:Data
}

export interface IRequestBody{
    quantity:number
    price:number
    productId:number
}
export interface Data {
  items: Basket[]
  totalItems: number
  totalPrice: number
}

export interface Register{
    firstName:string
    lastName:string
    email:string
    password:string
}
export interface Login{
    email:string
    password:string
}
export interface ChangePassword{
    oldPassword:string
    newPassword:string
    confirmPassword:string
}
export interface editUser{
  firstName: string,
  lastName: string,
  phoneNumber: number,
  picture: string,
  address: string,
  age: number
}
export interface User {
  firstName: string,
  lastName: string,
  phoneNumber: number,
  picture: string,
  address: string,
  age: number
}

