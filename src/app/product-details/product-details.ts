import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Inject, inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Productservice } from '../Services/productservice';
import { ProductModel } from '../Model/ProductModel';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { OrderRequestModel } from '../Model/OrderRequestModel';
import { AuthService } from '../auth-service';
import { AddProductInCart, CartProductRequest } from '../Model/AddProductInCart';


@Component({
  selector: 'app-product-details',
  imports: [CommonModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
      changeDetection: ChangeDetectionStrategy.OnPush  
  
})
export class ProductDetails {

specificationarrays:any[]=[];
    product: ProductModel | null = null;

    loading: boolean = false;

      errorMessage: string = '';
      quantity:number=1;

     private  prodocutService= inject(Productservice); // dI using construtor  

     private  authService= inject(AuthService); 
       private activateRouter = inject(ActivatedRoute);          // inject ActivatedRoute
  private router=inject(Router);
  
  private cd = inject(ChangeDetectorRef);

          userId: number | null = null;   

     constructor(@Inject(PLATFORM_ID) private platformId: Object) {
  if (isPlatformBrowser(this.platformId)) {
    const data = localStorage.getItem('userId');
      this.userId = data ? Number(data) : null;   
     }
  }
     


      ngOnInit(): void {
        


      if (this.router.lastSuccessfulNavigation?.extras?.state === undefined &&
      this.router.getCurrentNavigation()?.extras.state === undefined) {
      // this.router.navigate(["/complaint-register/complaint/register"]);
      this.router.navigate(["/Home"]);
    } else {
      debugger
      const id = this.router.lastSuccessfulNavigation?.extras?.state;
      this.getProductById(id);

    }

  }
  

  getProductById(id:any){
    debugger
    this.loading = true;
      this.prodocutService.getProductById(id).subscribe({
        next: (response) => {
          this.loading = false;
          if (response.statusCode === 200 && response.returnObject.length > 0) {
            this.product = response.returnObject[0];
            this.product.highlight= JSON.parse(this.product.highlight);
             this.specificationarrays = JSON.parse(this.product.specification);
             debugger

          } else {
            this.errorMessage = 'Product not found';
          }
            this.cd.markForCheck();

        },
        error: (err) => {
          this.loading = false;
          this.errorMessage = 'Error fetching product details';
          console.error(err);
        }
      });
      

  }
  buyNow()
      {
       
             if (!this.product || !this.userId) return;

         
        const orderRequestModel :OrderRequestModel =
        {
          UserId:this.userId,
          CreatedBy: this.userId,
          orderItemRequests :[
            {
              ProductId:this.product.id,
              Quantity:1
            }
          ]


        };
         console.log("Order Request:", orderRequestModel);
    
         debugger;
         this.prodocutService.PlaceOrderByProduct(orderRequestModel).subscribe({
          next: (result :any) => {
            console.log("Place Order  successsfully")

                  this.router.navigate(['/order']);
          },
            error: (err) => {
      console.error("place order failed ", err);
       }
    });
  


        

 }
  
   goToCart()
    {
        this.router.navigate(["/cart"]); 
    }
  increment() {
  this.quantity++;
   }

   decrement()
   {
    if (this.quantity > 1)
    {
      this.quantity--;
    }
   }
    addToCart()
    {
        if (!this.product || !this.userId) return;

         const addProductInCart :AddProductInCart =
        { 
          cartId: 0,
          userId:this.userId,
          createdBy: this.userId,
          cartProductRequesEntity :[
            {
            productId:this.product.id,
             quantity:this.quantity
            }
          ]


        };
                 console.log("cart  Request:", addProductInCart);

          debugger;
        this.prodocutService.AddToCart(addProductInCart).subscribe({

           next: (result :any) => {
            console.log("add Product in cart successsfully")

                  this.router.navigate(['/cart']);
           },
           error : (err) =>
           {
              console.error("failed add to cart",err);
           }


        });

    }


    goToCheckout()
    {
        if (!this.product) return; 

           const productToCheckout = {
            ...this.product,
            quantity:this.quantity
     
          };

              console.log("Product going to checkout:", productToCheckout);


  this.router.navigate(['/order'], { state: { product: productToCheckout } });


      // this.router.navigate(['/order'], { state: { productId: this.product.id  } });
    }


}
  


