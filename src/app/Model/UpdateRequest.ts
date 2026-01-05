export interface UpdateCartRequest 
{
    cartId:number,
    userId: number;
  productId: number;
  quantity: number;   
  modifiedBy: number; 
}