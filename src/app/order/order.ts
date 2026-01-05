import { ChangeDetectorRef, Component, Inject, inject, PLATFORM_ID } from '@angular/core';
import { Productservice } from '../Services/productservice';
import { AuthService } from '../auth-service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Address } from "../address/address";
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgToastModule, NgToastService } from 'ng-angular-popup';
import { ProductModel } from '../Model/ProductModel';

@Component({
  selector: 'app-order',
  imports: [CommonModule, FormsModule, ReactiveFormsModule,NgToastModule],
  templateUrl: './order.html',
  styleUrl: './order.css'
})
export class Order {

    private cd = inject(ChangeDetectorRef);
     private  productService= inject(Productservice); 
          private  authService= inject(AuthService);
              toast = inject(NgToastService);
          

               private router=inject(Router);

                     userId: number | null = null;   
       errorMessage: string = '';
           loading: boolean = false;
               product: ProductModel | null = null;
           


       orders: any[] = [];

       
  selectedItem: any = {};

       order:any;
   // for the address 
     showAddressForm = false;
      chooseAddressList = false;
      selectedAddress :any =null;
      confirmedSelectedAddress: any=null;




      //list of address
      listOfAddresses: any[] = [];


       constructor(@Inject(PLATFORM_ID) private platformId: Object, private activateRouter:ActivatedRoute) {
  if (isPlatformBrowser(this.platformId)) {
    const data = localStorage.getItem('userId');
      this.userId = data ? Number(data) : null;   
     }
  }

ngOnInit(): void {


  const state = this.router.getCurrentNavigation()?.extras.state || this.router.lastSuccessfulNavigation?.extras.state|| {};

              if (state['items']) {
    this.orders = state['items'];
    console.log("Selected Items from Cart:", this.orders);
  }
  else if (state['product']) {
    this.orders = [state['product']];
    console.log("Product from Buy Now:", this.orders);
  }
  else if (state['productId']) {
    this.getProductById(state['productId']);
  }
  else {
    this.router.navigate(['/Home']);
  }
  this.calculateTotalAmmout();

}
totalAmount:any;

incrementQuantity(item: any) {
  item.quantity++;
  this.calculateTotalAmmout();
}

decrementQuantity(item: any) {
  if (item.quantity > 1) {
    item.quantity--;
    this.calculateTotalAmmout();
  }
}

removeProduct(item: any) {
  this.orders = this.orders.filter(p => p.id !== item.id);
  this.calculateTotalAmmout();
}
calculateTotalAmmout()
{
    this.totalAmount = this.orders.reduce((sum, p) => sum + p.price * p.quantity, 0);

}
 getProductById(id:any){
    debugger
      this.productService.getProductById(id).subscribe({
        next: (response) => {
          this.loading = false;
          if (response.statusCode === 200 && response.returnObject.length > 0) {
            this.product = response.returnObject[0];
            
             debugger
           this.orders = [this.product];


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

  getOrderByUserId(userId:any)
  {
    debugger;
    this.productService.getOrderByUserId(userId).subscribe({
      
      next: (response:any) => {
       
        if(response.isError==0)
        {
        //  this.orders=response.returnObject;
                       this.orders=response.returnObject;

         console.log(this.order)
          this.cd.markForCheck();
        }
        else
        {
             this.errorMessage = 'Order not found';

        }
      },
       error: (err) => {
          this.errorMessage = 'Error fetching order details';
          console.error(err);
        }

     
    });
  }



     goToPayment() {
  this.router.navigate(['/payment']);
  }

  

  

  
  goToAddress()
  {
      
    this.router.navigate(['/address']);


  }



  // address form
   addressForm: FormGroup = new FormGroup({

    fullName: new FormControl('', Validators.required),
mobileNumber: new FormControl('', [Validators.required, Validators.pattern('[0-9]{10}')]),
alternateMobileNumber: new FormControl(''),
pincode: new FormControl('', [Validators.required, Validators.pattern('[0-9]{6}')]),
state: new FormControl('', Validators.required),
addressLine: new FormControl('', Validators.required),
locality: new FormControl('', Validators.required),
  landMark: new FormControl(''),
city: new FormControl('', Validators.required),
addressType: new FormControl('', Validators.required),




  })
  addressSubmit()
  {
     if(!this.userId)
    {

        alert(" User not logged in");
    return;
    }

     if (this.addressForm.invalid)
       {
    this.addressForm.markAllAsTouched();
    return;
  }

    const formValue = this.addressForm.value;

    const formData =  
    {
      userId: this.userId,
    fullName: formValue.fullName,
    mobileNumber: formValue.mobileNumber,
    alternateMobileNumber: formValue.alternateMobileNumber,
    pincode: formValue.pincode,
    state: Number(formValue.state),          
    addressLine: formValue.addressLine,
    locality: formValue.locality,
    landMark: formValue.landMark,
    city: formValue.city,
    addressType: Number(formValue.addressType) 
    };
    


    debugger;
     this.productService.addAddress(formData).subscribe(
      {
        next: (result: any) => {
          if (result.isError == 0) {

            this.toast.success('Add Address Successfully','Success',3000,true,true)
              this.addressForm.reset();


            this.router.navigateByUrl('/order');

          }
          else {
                        this.toast.danger('address not added','Error',3000)

          }
        },
        error: () => {
                       this.toast.warning('Please  try again  ', 'Error' , 3000);
        }
      });

  }

ChooseAddress(userId: any)
 {
  this.showAddressForm = false; // add form hide
  this.chooseAddressList = true;
    this.confirmedSelectedAddress = null;
  this.getAllAddressesByUserId(userId);
}
selectAddress(address: any) {


   this.selectedAddress = address;
}
confirmAddress()
{
  if(this.selectedAddress)
  {
    this.confirmedSelectedAddress = this.selectedAddress;
    this.chooseAddressList=false;



  }
}
// change button click
changeAddress(userId: any)
 {
  this.selectedAddress = null;
  this.showAddressForm = false;
  this.chooseAddressList = true;
    this.confirmedSelectedAddress = null; // optional, list disnyasathi

  this.getAllAddressesByUserId(userId);
}

// toggle add form
toggleAddressForm() 
{
  this.chooseAddressList = false; // list hide
  this.selectedAddress = null; // hide selected card
  this.showAddressForm = true;
}

  getAllAddressesByUserId(userId:number)
  {
    debugger;
    this.productService.getAllAddressesByUserId(userId).subscribe({
      
      next: (response:any) => {
       
        if(response.isError==0)
        {
          this.listOfAddresses=response.returnObject;
          console.log(this.listOfAddresses);

          
          this.cd.markForCheck();
        }
              else if (this.listOfAddresses.length === 0) 
            {
              this.cd.detectChanges();
          this.toast.info('You have no addresses. Please add one!', 'Info', 3000);
          this.showAddressForm=true;
                    this.cd.markForCheck();


        }
        else
        {
             this.toast.danger('address not added','Error',3000)

        }
      },
       error: (err) => {

         this.toast.warning('Please  try again  ', 'Error' , 3000);

        }

     
    });
  }


  
     // checkout.component.ts
stateMap: { [key: number]: string } = {
  1: 'Maharashtra',
  2: 'Gujarat',
  3: 'Delhi',
  4: 'Karnataka',
  5: 'Tamil Nadu'
};


}
