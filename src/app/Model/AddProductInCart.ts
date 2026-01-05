
export interface CartProductRequest
{
    
  productId: number;
  quantity: number;
}

export interface AddProductInCart
{
    cartId: number;
  userId: number;
  createdBy: number;
     cartProductRequesEntity: CartProductRequest[];


}