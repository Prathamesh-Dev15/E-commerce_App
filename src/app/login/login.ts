import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { error } from 'node:console';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { LoginModel } from '../Model/LoginModel';
import { Productservice } from '../Services/productservice';
import { AuthService } from '../auth-service';
import { NgToastComponent, NgToastModule, NgToastService } from 'ng-angular-popup';
import { fail } from 'node:assert';



@Component({
  standalone: true,
  selector: 'app-login',
  imports: [FormsModule,RouterLink,NgToastModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']

})
export class Login {



  loginObj: LoginModel = new LoginModel();
  
  productService = inject(Productservice);
  router = inject(Router);
  authService = inject(AuthService);
    toast = inject(NgToastService);






  onLogin()
  {    
    
    debugger;
   this.productService.onLogin(this.loginObj).subscribe({
      next: (result: any) => {
              console.log("Login API Response:", result); 

        if (result.isSuccess) {

          debugger;
          this.toast.success('Login successful', 'Success', 3000,true,true);        


          this.authService.setToken(result.token, result.userId,result.firstName);

    

          
          
          this.router.navigateByUrl('/Home');
        } else {
                  
              this.toast.danger('Invalid  username and password', 'Error' , 3000);

          
            }
      },
      error: () => {
                       this.toast.warning('Please  try again  ', 'Error' , 3000);

      }
    });
  }


   
    



 
}


