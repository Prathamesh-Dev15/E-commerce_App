

export interface ProductResponse
{
  statusCode: number;
  detailsError: string;
  returnObject: ProductModel[]; 
  isError: number;
}


export interface ProductModel
 {
  id: number;
  name: string;
  description: string;
  price: number;
  discountPercentage: number;
  discountAmount:number,
  finalPrice:number,
  stock:number;
  productImageUrl:string;
  highlight:string;
  specification:string
  // createdBy: number;
  // modifiedBy: number;
  // createdDate: string;
  // modifiedDate: string;
}


