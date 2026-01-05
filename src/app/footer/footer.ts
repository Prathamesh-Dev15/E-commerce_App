import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [CommonModule],
  standalone:true,
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {


     private router=inject(Router);

  isOnCartPage(): boolean {
    return this.router.url.includes('/cart');
  }
   isOnOrderPage(): boolean {
    return this.router.url.includes('/order');
  }

    
  
}
