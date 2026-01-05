
import { Component, VERSION, ViewChildren, inject, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, QueryList, ElementRef, ViewChild, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { Productservice } from '../Services/productservice';
import { ProductModel, ProductResponse } from '../Model/ProductModel';
import { fromEvent, Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { AddProduct } from '../add-product/add-product';
import { AddProductInCart } from '../Model/AddProductInCart';
import { NgToastModule, NgToastService } from 'ng-angular-popup';
import { NgxPaginationModule } from 'ngx-pagination';
import { Header } from "../header/header";

declare var bootstrap: any;


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, NgToastModule, NgxPaginationModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
    changeDetection: ChangeDetectionStrategy.OnPush  

})
export class Home implements OnInit{
  
  @ViewChildren('item') items!: QueryList<ElementRef>;
  @ViewChildren('indicator') indicators!: QueryList<ElementRef>;
  @ViewChild('carousel', { static: true }) carousel!: ElementRef;
    carousels: { imageUrl: string }[] = [];   

    // user id 
        userId:number| null=null;


  productList: ProductModel[] = [];
  isLoading = false;
  change$!: Observable<number>;


   private cd = inject(ChangeDetectorRef);
       toast = inject(NgToastService);
   
  private prodocutService = inject(Productservice);
      product: ProductModel | null = null;



   constructor( public dialog: MatDialog, public router: Router,@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      const data = localStorage.getItem('userId');
      this.userId = data ? Number(data) : null;   
    }
  }


   ngOnInit(): void {

    this.carousels = [
  { imageUrl: 'Assets/Images/bg.jpg' },
  { imageUrl: 'Assets/Images/download.jpg' },
  { imageUrl: 'Assets/Images/shop.jpg' },
];

    this.getAllProduct();
   }
     ngAfterViewInit(): void {

     this.items.first.nativeElement.classList.add("active");
    this.indicators.first.nativeElement.classList.add("active");

    // Slide change observable
    this.change$ = fromEvent(this.carousel.nativeElement, 'slid.bs.carousel').pipe(
      startWith({ to: 0 }),
      map((res: any) => res.to as number)
    );

    // Bootstrap Carousel init with automatic slide & interval
    new bootstrap.Carousel(this.carousel.nativeElement, {
      interval: 1000, // 2 seconds
      ride: 'carousel'
    });
  }
toggle(modalElement: HTMLElement) {
    const dropdown = new bootstrap.Dropdown(modalElement);
    dropdown.toggle();
  }

   trackByProductId(index: number, item: ProductModel): number {
    return item.id; // assuming 'id' is number and unique
  }

  

  
// using pagination
  currentPage: number = 1; // current page number
  pageSize: number = 3; // items per page



  getAllProduct()
  {
    debugger;
    this.isLoading=true;
     this.prodocutService.getAllProduct().subscribe({   //ha api call integrate kela tr response made data millto so  
                                                        // so tya data la catch karnaya sathi subscribe karava 
                                                        //subsribe mhnje apan like callback URL jo data return karte to catch sathi subscribe lagel
      next:(response :ProductResponse) =>
    // api call cha result -> response 
      // so data ek variable made hold    productList: ProductModel[] = []; ProductList array type Product model
      {
        console.log("Response:", response);
        if(response.statusCode==200 && !response.isError)
        {
          debugger;
          //resposne (result ) - stored to prodcutList variable
          debugger;
           this.productList = response.returnObject // api call response hold here 

          console.log('productList set:', this.productList);
          this.cd.markForCheck();
        }

        this.isLoading = false; // Don't forget to stop loading here
      },

      error: () => {
        console.log("API call failed");
        this.isLoading = false;
      }
    });
  }
 

productDeatils1(product:any){
  debugger
this.router.navigate(['/product'], { state:product.id });
}

addToCart(product:any)

{

   if (!product || !this.userId) return;

  const addProductInCart :AddProductInCart=
  {
    cartId:0,
    userId:this.userId,
    createdBy:this.userId,
    cartProductRequesEntity :[
            {
            productId:product.id,
             quantity:1
            }
          ]

  };
  debugger;
  console.log("cart request Model",addProductInCart);
  debugger;
  this.prodocutService.AddToCart(addProductInCart).subscribe(
    {
          next: (result: any) => {
                  this.router.navigate(['/cart']);
                            this.toast.success('add Product In Your Cart', 'Success', 3000,true,true);        


          },
            error : (err) =>
           {
              console.error("failed add to cart",err);
           }

    }
  )
}

}
 

