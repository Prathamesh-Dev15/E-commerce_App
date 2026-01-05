
export interface CartResponse
{
    statusCode: number;
      detailsError: string;
      returnObject: CartModel[]; 
      isError: number;
}

export interface CartModel{

     cartId: number;
  userId: number;
  createBy: number;
  priceDetails: PriceDetails;
  productDetailsResponseEntities: ProductDetailsResponseEntity[];
}

export interface PriceDetails{

    totalPrice: number;
  totalDiscount: number;
  totalAmount: number;
  promiseFee: number;
}
export interface ProductDetailsResponseEntity{
    productId: number;
  name: string;
  description: string;
  price: number;
  discount: number;
  stock: number;
  productImageUrl: string;
  highlight: string;
  specification: string;
  quantity: number;  
}


