import { Binary } from "@angular/compiler";

export class UserModel
 {
  roleId: number;
  firstName: string;
  lastName: string;
  middleName: string;
  phoneNumber: number;
  email: string;
  password: string;
  profileImage :any;


  createdDate: Date;

  createdBy: number;
  modifiedBy: number;
  modifiedDate: Date;

  constructor() 
  {
     this.roleId = 0;
    this.firstName = '';
     this.lastName = '';
    this.middleName = '';
    this.phoneNumber =  0;
    this.email = '';
    this.password = '';
    this.profileImage='';
    this.createdDate = new Date();
    this.createdBy = 0;
    this.modifiedBy = 0;
    this.modifiedDate = new Date();
  }
}
