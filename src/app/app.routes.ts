import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Cart } from './cart/cart';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { AddProduct } from './add-product/add-product';
import { ProductDetails } from './product-details/product-details';
import { Order } from './order/order';
import { Payment } from './payment/payment';
import { Address } from './address/address';
import { OrderHistory } from './order-history/order-history';
import { DataAcess } from './data-acess/data-acess';

export const routes: Routes = [
    {
        path :'Home',
        component :Home
    },
   
    {
         path:'cart',
         component:Cart
    },
     {
         path:'login',
         component:Login

    },
    {
         path:'signup',
         component:Signup
    },
    {
        path:'addProduct',
        component:AddProduct
    },
    {
        path:'product',
        component:ProductDetails
      
    },
    {
        path:'order',
        component:Order      
    },
    {
        path:'payment',
        component:Payment      
    },
     {
        path:'address',
        component:Address      
    },
    {
        path:'OrderHistory',
        component:OrderHistory
    },
    {
        path:'data-acess',
        component:DataAcess
    }
   

      

   
];
