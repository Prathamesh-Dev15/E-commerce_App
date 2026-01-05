import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-single-product',
  imports: [CommonModule, MatDialogModule],
  templateUrl: './get-single-product.html',
  styleUrl: './get-single-product.css'
})
export class GetSingleProduct {


  productDetail : any  ;

constructor( public dialogRef: MatDialogRef<GetSingleProduct>,
    @Inject(MAT_DIALOG_DATA) public data: any)
{ 
  debugger;
   this.productDetail = this.data.value;

}



}
