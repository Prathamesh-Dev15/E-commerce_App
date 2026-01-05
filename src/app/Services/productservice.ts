import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProductModel, ProductResponse } from '../Model/ProductModel';
import { CartResponse } from '../Model/CartModel';
import { OrderRequestModel } from '../Model/OrderRequestModel';
import { AddProductInCart } from '../Model/AddProductInCart';
import { VerifyPaymentRequest } from '../Model/VerifyPaymentRequest';



@Injectable({
  providedIn: 'root'
})
export class Productservice {
  
  // constructor(private http : HttpClient)
  // {
  // } //old way 

  http=inject(HttpClient) // new way ang-16

  //step1 

     onLogin(obj:any)
      {
        return this.http.post("http://localhost:5157/api/Auth/AuthToken",obj);
      }

      //step 2 
      getAllProduct() :Observable<any>
      {
        //pass the URL 
        return this.http.get<any>("http://localhost:5055/api/Product/GetAllProduct");

      }
      getProductById(productId: number): Observable<ProductResponse> {
  return this.http.get<ProductResponse>(`http://localhost:5055/api/Product/GetProductById/${productId}`);
}
       
      // used for user register 
      registerUser(formData:any)
      { 
         return this.http.post("http://localhost:5222/api/User/RegisterUser", formData);
      }

      //used for add Product .
      addProduct(formData:FormData)
      {
          return this.http.post("http://localhost:5055/api/Product/AddProduct", formData);

      }

      getCartByUserId(userId:number) : Observable<any[]>
      {
      
        return this.http.get<any[]>(`http://localhost:5130/api/Cart/ViewCartByUserId/${userId}`);
        
      }
      
      updateQuantity(updateRequest:any ):  Observable <any>
      {
          return this.http.put<any>("http://localhost:5130/api/Cart/UpdateCart", updateRequest);

      }
       DeleteCartItem(removeRequest:any ):  Observable <any>
      {
          return this.http.delete<any>("http://localhost:5130/api/Cart/DeleteProductFromCart",
            {
              headers :{ 'Content-Type': 'application/json'},
              body: removeRequest
            });

      }

      //placeorderbyproduct 
      //http://localhost:5032/api/Order/PlaceOrderByProduct
      
    PlaceOrderByProduct(orderRequestModel :OrderRequestModel) : Observable<any>
    {
      return this.http.post("http://localhost:5032/api/Order/PlaceOrderByProduct", orderRequestModel);

    }

    //addtocart 
    //http://localhost:5130/api/Cart/AddProductInCart

    AddToCart(addProductInCart :AddProductInCart) : Observable<any>
    {
      return this.http.post("http://localhost:5130/api/Cart/AddProductInCart",addProductInCart);
    }

    getOrderByUserId(userId:number) : Observable<any[]>
    {
        return this.http.get<any[]>(`http://localhost:5032/api/Order/getOrderByUserId/${userId}`);
    }
    createPayment(paymentRequest: PaymentRequest) : Observable<any>
    {
      // http://localhost:5217/api/Payment/CreatePayment
      return this.http.post("http://localhost:5217/api/Payment/CreatePayment",paymentRequest);

    }
     verifyPayment(verifypaymentRequest: VerifyPaymentRequest) : Observable<any>
    {
      // http://localhost:5217/api/Payment/VerifiedPayment
      return this.http.post("http://localhost:5217/api/Payment/VerifiedPayment",verifypaymentRequest);

    }
    

    //get the adress by useId : 
     getaddressByUserIdAddreesId(userId:number,addressId:number) : Observable<any[]>
    {
       return this.http.get<any>(`http://localhost:5227/api/Address/${userId}/${addressId}`);
    }

 
      addAddress(formData:any)
      { 
         return this.http.post("http://localhost:5227/api/Address/AddAddress", formData);
      }
      getAllAddressesByUserId(userId:number) : Observable<any>
      {
        return this.http.get<any>(`http://localhost:5227/api/Address/${userId}`);
        
      }


   
  }
  
      

      

  
