import { Component, Inject, inject, OnChanges, OnInit, PLATFORM_ID, SimpleChanges } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterLink } from '@angular/router';
import { Cart } from '../cart/cart';
import { Login } from '../login/login';
import { Token } from '@angular/compiler';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { filter, retry, Subject } from 'rxjs';
import { AuthService } from '../auth-service';
import { FormsModule } from '@angular/forms';
import { MatBadgeModule } from '@angular/material/badge';




@Component({
  selector: 'app-header',
  imports: [RouterLink, CommonModule, FormsModule, MatBadgeModule],

  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header  implements OnInit {

  firstname: string = '';
    onCartPage = false;
    onOrderPage=false;


  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}





   
   authService = inject(AuthService);
  isLoggedIn = false;
  router=inject(Router);


  ngOnInit() {
    this.authService.loginStatus$.subscribe((status) => {
      this.isLoggedIn = status;
       if (isPlatformBrowser(this.platformId)) {
      this.firstname = localStorage.getItem('firstName') || '';
    }
    });

     this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        this.onCartPage = this.router.url === '/cart';
        this.onOrderPage=this.router.url===   '/order';
      });
  }
   
  logout() {
  this.authService.removeToken();
  this.router.navigate(['/login']);
  }



  }


 



     

