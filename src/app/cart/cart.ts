import { ChangeDetectorRef, Component, Inject, inject, PLATFORM_ID } from '@angular/core';
import { Productservice } from '../Services/productservice';
import { Console } from 'node:console';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';
import { AngularEditorModule } from "@kolkov/angular-editor";
import { ProductDetails } from '../product-details/product-details';
import { Router } from '@angular/router';
import { AuthService } from '../auth-service';
import { response } from 'express';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cart',
    standalone: true,

  imports: [CommonModule, AngularEditorModule,FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {

  private cd = inject(ChangeDetectorRef);
  
     private  prodocutService= inject(Productservice); 
          private  authService= inject(AuthService); 


     private router=inject(Router);
     
    userData: any;
      userId: number | null = null;   


  
    cart: any;
    priceDetails:any;
    
      errorMessage: string = '';

    




    
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
  if (isPlatformBrowser(this.platformId)) {
    const data = localStorage.getItem('userId');
      this.userId = data ? Number(data) : null;   
  }
}

ngOnInit(): void {
  debugger;

  const userId = this.authService.getUserId();
  console.log("Cart UserId:", userId);

  if (userId) {
    this.getCartByUserId(userId);
  }
}


  getCartByUserId(userId:any){
    debugger
      this.prodocutService.getCartByUserId(userId).subscribe({
        next: (response:any) => {
          debugger
                    

          if (response.isError==0) {

             const cart=response.returnObject[0];
             this.cart = cart;   
        this.priceDetails = cart.priceDetails;



         
                      this.cd.markForCheck();


          

          } else {
            this.errorMessage = 'cart not found';
          }

        },
        error: (err) => {
          this.errorMessage = 'Error fetching product details';
          console.error(err);
        }
      });


      
  }
incrementQuantity(item: any) {
  const updateRequest = {
    cartId: this.cart.cartId,
    userId: this.userId,
    productId: item.productId,
    quantity: 1,
    modifiedBy: Number(this.userId)
  };

  this.prodocutService.updateQuantity(updateRequest).subscribe({
    next: (res: any) => {
      if (res.isError == 0) {

        item.quantity = item.quantity + 1;  
        this.recalculatePriceDetails();
      }
    },
    error: (err) => {
      console.error("Error incrementing quantity", err);
    }
  });
}

decremenetQuantity(item: any) {
  const updateRequest = {
    cartId: this.cart.cartId,
    userId: this.userId,
    productId: item.productId,
    quantity: -1,
    modifiedBy: Number(this.userId)
  };
  this.prodocutService.updateQuantity(updateRequest).subscribe({
    next: (res: any) => {
      if (res.isError == 0) {

        if(res.returnObject == null)
        {
this.cart.productDetailsResponseEntities = 
  this.cart.productDetailsResponseEntities.filter((i: any) => Number(i.productId) !== Number(item.productId));
        }
        else
        {
                    item.quantity = item.quantity - 1;  

        }
        
        this.recalculatePriceDetails();
      }
    },
    error: (err) => {
      console.error("Error incrementing quantity", err);
    }
  });
}

recalculatePriceDetails() 
{
  if (!this.cart || !this.cart.productDetailsResponseEntities) return;

  let totalPrice = 0;
  let totalDiscount = 0;
  let promiseFee = 0;

  this.cart.productDetailsResponseEntities.forEach((i: any) => {
    totalPrice += i.price * i.quantity;
    totalDiscount += (i.price - i.finalPrice) * i.quantity;
    promiseFee += (i.promiseFee || 0) * i.quantity;
  });

  this.priceDetails = {
    totalPrice: totalPrice,
    totalDiscount: totalDiscount,
    promiseFee: promiseFee,
    totalAmount: totalPrice - totalDiscount + promiseFee
  };

  this.cd.detectChanges();
}


goToOrder() {
 

  const selectedItems = this.cart.productDetailsResponseEntities
    .filter((x: any) => x.isSelected);

  if (selectedItems.length === 0) {
    alert("Please select at least one item to buy.");
    return;
  }

  this.router.navigate(['/order'], { state: { items: selectedItems } });
}




// delete product
  
removeItem(item:any)
{
  const removeRequest = {
    cartId: this.cart.cartId,
    productId: item.productId



  };

  this.prodocutService.DeleteCartItem(removeRequest).subscribe({
     next : (response:any) =>
     {
       if (response.isError == 0) {
        
            this.cart.productDetailsResponseEntities = this.cart.productDetailsResponseEntities.filter(
          (i: any) => i.productId != item.productId);
          this.getCartByUserId(this.userId);
          this.cd.markForCheck();
     }
    },
    error: (err) => {
      console.error("Error  here ", err);
    }
  })
}

  productDeatils1(item:any){
  debugger
this.router.navigate(['/product'], { state: { id: item.id } });



}



goToHome()
{
  this.router.navigate(['/Home'])
}


  
 

}

 