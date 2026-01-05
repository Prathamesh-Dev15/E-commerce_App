import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  
   private tokenKey = 'token';
   private userIdKey ='userId';
   private firstNameKey='firstName';

  private loginStatus = new BehaviorSubject<boolean>(false);
  loginStatus$ = this.loginStatus.asObservable();

  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    debugger;
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.loginStatus.next(this.hasToken());
  }

  private hasToken(): boolean {
    if (!this.isBrowser) return false; // server side, no localStorage
    return !!localStorage.getItem(this.tokenKey);
  }

  setToken(token: string,userId:number,firstName:string) {

    if (this.isBrowser) {

      localStorage.setItem(this.tokenKey, token);
      localStorage.setItem(this.userIdKey, userId.toString());
      localStorage.setItem(this.firstNameKey, firstName);
      this.loginStatus.next(true);
    }
  }
   getUserId(): number | null {
    if (!this.isBrowser) return null;
    const data = localStorage.getItem(this.userIdKey);
    return data ? Number(data) : null;
  }

  getFirstName(): string | null {
    if (!this.isBrowser) return null;
    return localStorage.getItem(this.firstNameKey);
  }

  removeToken() {
    if (this.isBrowser) {
      // localStorage.removeItem(this.tokenKey);
      localStorage.clear();
      this.loginStatus.next(false);
    }
  }

  isLoggedIn(): boolean {
    return this.hasToken();
  }
}
