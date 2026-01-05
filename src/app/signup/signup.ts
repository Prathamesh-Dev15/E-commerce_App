import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Productservice } from '../Services/productservice';
import { first, from } from 'rxjs';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { profile } from 'console';

@Component({
  selector: 'app-signup',
   imports: [ ReactiveFormsModule] ,// 
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup  implements OnInit
 {

    
    productService = inject(Productservice);
    router = inject(Router);

      selectedFile: File | null = null;
  
  ngOnInit(): void {
      
  }



  registerForm  = new FormGroup({
  roleId : new FormControl("",[Validators.required]),
  firstName : new FormControl("" ,[Validators.required]),
  lastName : new FormControl(""),
  middleName : new FormControl(""),
  email : new FormControl("",[Validators.email]),
  password : new FormControl(""),
  phoneNumber : new FormControl(""),  
  profileImage: new FormControl("")
  
});





 onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  registerFromSubmited()
  { 
     if (!this.selectedFile) {
      alert('Please select a profile image');
      return;
    }

   const formValue = this.registerForm.value;
    const formData = new FormData();

    // Append form fields
    formData.append('roleId', formValue.roleId!);
    formData.append('firstName', formValue.firstName!);
    formData.append('lastName', formValue.lastName ?? '');
    formData.append('middleName', formValue.middleName ?? '');
    formData.append('email', formValue.email!);
    formData.append('password', formValue.password ?? '');
    formData.append('phoneNumber', formValue.phoneNumber ?? '');

    // Append image file
    formData.append('profileImage', this.selectedFile);
    

    debugger;
  // Call API with formData
    this.productService.registerUser(formData).subscribe({
      next: (result: any) => {
        if (result.isError==0) {
          alert('Register Successful');
          this.router.navigateByUrl('/login');
        } else {
          alert('Register failed: ' );
        }
      },
      error: () => {
        alert('API call error');
      }
    });
  }
}
