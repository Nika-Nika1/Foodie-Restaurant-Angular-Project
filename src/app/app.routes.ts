import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Menu } from './menu/menu';
import { Cart } from './cart/cart';
import { combineLatest } from 'rxjs';
import { Register } from './register/register';
import { LogIn } from './log-in/log-in';
import { Verify } from './verify/verify';

export const routes: Routes = [
    {
        path:"",
        component:Home
    },
    {
        path:"menu",
        component:Menu
    },
    {
        path:"cart",
        component:Cart
    },
    {
        path:"register",
        component:Register
    },
    {
       path:"logIn",
       component:LogIn
    },
    {   path:"verify",
        component:Verify
    }
];
