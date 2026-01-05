
export interface PaymentRequest
{
  orderId: number;   
    userId: number;
    amount: number;
    productId: number;
    quantity: number;
      currency?: string; 

}