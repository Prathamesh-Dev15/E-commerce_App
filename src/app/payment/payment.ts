import { Component, inject, Inject, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { Productservice } from '../Services/productservice';
import { AuthService } from '../auth-service';
import { PaymentRequest } from '../Model/PaymentRequest';
import { VerifyPaymentRequest } from '../Model/VerifyPaymentRequest';
import { NgToastModule, NgToastService } from 'ng-angular-popup';


@Component({
  selector: 'app-payment',
  standalone: true,

  imports: [CommonModule,NgToastModule],
  templateUrl: './payment.html',
  styleUrls: ['./payment.css']
})




export class Payment 
{
  private cd = inject(ChangeDetectorRef);
  private productService = inject(Productservice);
  private authService = inject(AuthService);
  private router = inject(Router);
  private toast= inject(NgToastService);


  userId: number | null = null;
  errorMessage: string = '';
  orders: any[] = [];
  order: any;






  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const data = localStorage.getItem('userId');
    this.userId = data ? Number(data) : null;

    const userId = this.authService.getUserId() || this.userId;
    if (userId) this.getOrderByUserId(userId);

    this.loadRazorpayScript().catch(err => console.error(err));
  }
   

      
  getOrderByUserId(userId: number) 
  {
    debugger;
    this.productService.getOrderByUserId(userId).subscribe({
      next: (response: any) => {
        if (!response.hasError) {
          this.orders = response.returnObject;
          this.order = this.orders[0];
          this.cd.markForCheck();
        } else {
      this.toast.warning('order not found ', 'Success', 3000,true,true);        
        }
      },
      error: err => {
        this.errorMessage = 'Error fetching order details';
        console.error(err);
      }
    });
  }

  loadRazorpayScript(): Promise<void> {
    return new Promise((resolve, reject) => {
      if ((window as any).Razorpay) { resolve(); return; }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject('Razorpay SDK failed to load.');
      document.body.appendChild(script);
    });
  }

  async payment(paymentreq: any) {
    if (!isPlatformBrowser(this.platformId)) return;

    try {
      await this.loadRazorpayScript();


      debugger;
      const orderItem = this.order.orderItems[0];

      const paymentRequest: PaymentRequest = {
        orderId: this.order.orderId,
        userId: this.userId!,
        productId: orderItem.productId,
        quantity: orderItem.quantity,   

        amount: this.order.amount,
        currency:this.order.currency
      };




      this.productService.createPayment(paymentRequest as any).subscribe({
        next: (result: any) => {
          if (!result.hasError) {
            const paymentDetail = result.returnObject[0];

            const options: any = {
              key: 'rzp_test_RFov3glaquxtgu',
              amount: paymentDetail.amount * 100,
              currency: paymentDetail.currency,
              name: 'Nasik-Ecommerce',
              description: 'Test Payment',
              order_id: paymentDetail.transactionNumber,
              handler: (response: any) => {
                const verifyPayment: VerifyPaymentRequest = {
                  razorpayOrderId: response.razorpay_order_id,
                  razorpayPaymentId: response.razorpay_payment_id,
                  razorpaySignature: response.razorpay_signature
                };

                this.productService.verifyPayment(verifyPayment).subscribe(res => {
                  if (!res.hasError) {


                              this.toast.success('Payment successful', 'Success', 3000,true,true);        



                    this.getOrderByUserId(this.userId!);
                  } else {
                              this.toast.danger('Payment fail', 'Success', 3000,true,true);        
                  }
                });
              },
              prefill: {
                name: "Prathamesh Gosavi",
                email: "prathames@gmail.com",
                contact: "8668581788"
              },
              theme: { color: "#3399cc" }
            };

            const rzp = new (window as any).Razorpay(options);
            rzp.open();
          }
        },
        error: err => console.error("Error creating payment", err)
      });

    } catch (err) {
      console.error('Error loading Razorpay', err);
    }
  }
}











