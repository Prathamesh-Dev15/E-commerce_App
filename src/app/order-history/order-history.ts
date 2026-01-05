import { Statement } from '@angular/compiler';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-order-history',
  imports: [],
  templateUrl: './order-history.html',
  styleUrl: './order-history.css'
})
export class OrderHistory {

  constructor(private router : Router)
  {

  }
  passDataToTargetPage()
  {
    const dataToSend = 
    {
      id:1,
      productName:"TV",
      quantity:2,
      price :12000

    };
    this.router.navigate(['/payment page'], {state:{ data:dataToSend}})
  }

}
