import { Component, Inject, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { Productservice } from '../Services/productservice';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth-service';
import { CommonModule, isPlatformBrowser } from '@angular/common';


@Component({
  selector: 'app-address',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './address.html',
  styleUrl: './address.css'
})
export class Address implements OnInit {


  private productService = inject(Productservice)
  private  authService= inject(AuthService); 
  private router = inject(Router)
  
    userData: any;
      userId: number | null = null;   

      showAddressForm: boolean = false; 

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

  

  }
  addressForm: FormGroup = new FormGroup({

    fullName: new FormControl("",),
    mobileNumber: new FormControl(""),
    alternateMobileNumber: new FormControl(""),
    pincode: new FormControl(""),
    state: new FormControl(""),
    addressLine: new FormControl(""),
    locality: new FormControl(""),
    landMark: new FormControl(""),
    city: new FormControl(""),
    addressType: new FormControl(""),





  })

  addressSubmit() {

    if(!this.userId)
    {
        alert(" User not logged in");
    return;
    }
    const formValue = this.addressForm.value;
    const formData = new FormData();


     formData.append('userId', this.userId.toString());
    formData.append('fullName', formValue.fullName);
    formData.append('mobileNumber', formValue.mobileNumber);
    formData.append('alternateMobileNumber', formValue.alternateMobileNumber);
    formData.append('pincode', formValue.pincode);
    formData.append('state', formValue.state);
    formData.append('addressLine', formValue.addressLine);
    formData.append('locality', formValue.locality);
    formData.append('landMark', formValue.landMark);
    formData.append('city', formValue.city);
    formData.append('addressType', formValue.addressType);


    debugger;
    this.productService.addAddress(formData).subscribe(
      {
        next: (result: any) => {
          if (result.isError == 0) {
            alert('Register Successful');
            this.router.navigateByUrl('/login');
          }
          else {
            alert("address addd fail")
          }
        },
        error: () => {
          alert('API call error');
        }
      });




  }

  
  toggleAddressForm() {
    if(this.showAddressForm)
    {
      this.showAddressForm=false;
    }
    else
    {
        this.showAddressForm=true;
    }
  }


}
