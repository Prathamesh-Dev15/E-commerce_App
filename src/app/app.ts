import { Component, signal } from '@angular/core';
import { Header } from "./header/header";
import { RouterOutlet } from '@angular/router';
import { Footer } from "./footer/footer";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Login } from "./login/login";
import { NgToastComponent, NgToastModule } from "ng-angular-popup";



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, FormsModule, ReactiveFormsModule, NgToastComponent,NgToastModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('E-Commerce_WebApp');
}
