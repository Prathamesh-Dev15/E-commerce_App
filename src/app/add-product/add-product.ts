import { Component, inject, OnInit } from '@angular/core';
import { Productservice } from '../Services/productservice';
import { Router } from '@angular/router'; 
import { FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { from } from 'rxjs';
import { AngularEditorConfig, AngularEditorModule } from '@kolkov/angular-editor';
import { CommonModule } from '@angular/common';
import { Deserializer } from 'v8';
import { Title } from '@angular/platform-browser';
import { Console } from 'console';


@Component({
  selector: 'app-add-product',
  imports: [ReactiveFormsModule,RouterModule,AngularEditorModule,CommonModule, FormsModule  ],

  templateUrl: './add-product.html',
  styleUrl: './add-product.css'
})
export class AddProduct   {
subspecification:any;
details:any;

newArray: any[] =[{
  Title:'',

}]
subspecifiactinarray: any[] =[{
subspecification:'',
details:''
}]

mainpecifiactinarray: any[] =[{
  mainspecification:'',
  subspecifiactinarray: [
        { subspecification: '', details: '' }
      ]
}]
mainspecification:any;
 toolbarHiddenButtons: [[], []] | undefined
   htmlContent = '';
    config: AngularEditorConfig = {
    editable: true,
    spellcheck: true,
    minHeight: '20rem',
    maxHeight: '20rem',
    placeholder: 'Enter text here...',
    translate: 'no',
    sanitize: false,
    toolbarPosition: 'top',
    defaultFontName: 'Arial',
    customClasses: [
      {
        name: 'quote',
        class: 'quote',
      },
      {
        name: 'redText',
        class: 'redText'
      },
      {
        name: 'titleText',
        class: 'titleText',
        tag: 'h1',
      },
    ]
  };
  
  
    productService = inject(Productservice);
    router = inject(Router);

      selectedFile: File | null = null;
       Group: FormGroup;
  formBuilder: any;
      constructor(    private fb: FormBuilder)
      {
            this.Group = this.fb.group({
              name:'',
               categoryId : '',
  
  price : '',
  discount : '',
  stock : '',
  Highlight : [] 
               


     
    })
  }
      
  
  ngOnInit(): void {
      
 
  }
   
  

   onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }
   addProductFromSubmited()
  { 
    debugger;
     if (!this.selectedFile) {
      alert('Please select a profile image');
      return;
    }
    
    //  let obj = {
    //       CategoryId : this.Group.value.categoryId,
    //   Name :this.Group.value.name,
      
    //   Description: this.htmlContent,
    //   Price:this.Group.value.price,
    //   Discount:this.Group.value.discount,
    //   Stock:this.Group.value.stock,
    //   ProductImage:this.selectedFile,
    //     };
  //  const formValue = this.addProductForm.value;

    const formData = new FormData();

    // Append form fields
    formData.append('name', this.Group.value.name);
    formData.append('categoryId', this.Group.value.categoryId);


   debugger;
   
    formData.append('description', String(this.htmlContent) );

    formData.append('price', this.Group.value.price);
    formData.append('discount', this.Group.value.discount);
    formData.append('stock', this.Group.value.stock);

    // Append image file
   formData.append('ProductImage', this.selectedFile);

//   const high = this.newArray.map(item => ({
//   Highlight: item.Title
// }));



// formData.append('Highlight', JSON.stringify(high));


//   console.log(JSON.stringify(high));

const high = this.newArray.map(item => item.Title);

// Convert array → JSON string
const highlightString = JSON.stringify(high);

// Send as string
formData.append("Highlight", highlightString);
  
formData.append("specification",  JSON.stringify(this.mainpecifiactinarray));
    debugger; 

    this.productService.addProduct(formData).subscribe({
      next: (result: any) => {
        if (result.isError==0) {
          alert('add Product Successful');
          this.router.navigateByUrl('/home');
        } else {
          alert('add Product failed: ' );
        }
      },
      error: () => {
        alert('API call error');
      }
    });
  } 
  removeRow(i :any)
  {
    this.newArray.splice(i,1);
  }
  addItem()
  {
    this.newArray.push({
      Title:''
  });

  }

 
addMainSpecification() {
  debugger
  this.mainpecifiactinarray.push({
    mainspecification: '',
    subspecifiactinarray: [
      { subspecification: '', details: '' }
    ]
  });
  this.mainpecifiactinarray;
  debugger
}

removeMainSpecification(i: number) {
  this.mainpecifiactinarray.splice(i, 1);
}

addSubSpecification(i: number) {
  this.mainpecifiactinarray[i].subspecifiactinarray.push({
    subspecification: '',
    details: ''
  });
}

removeSubSpecification(i: number, j: number) {
  this.mainpecifiactinarray[i].subspecifiactinarray.splice(j, 1);
}
 
}
