
export interface OrderItemRequest {
  ProductId: number;
  Quantity: number;
}
export interface OrderRequestModel
{
    UserId: number;
  CreatedBy: number ;

    orderItemRequests: OrderItemRequest[];

} 
