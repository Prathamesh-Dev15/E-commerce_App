import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-data-acess',
  imports: [],
  templateUrl: './data-acess.html',
  styleUrl: './data-acess.css'
})
export class DataAcess  implements OnInit{

  constructor(private router:Router)

  {

  }
    ngOnInit(): void {
  const navigation = this.router.getCurrentNavigation();

  if (navigation?.extras?.state) {
    const receivedData = navigation.extras.state['data'];
    console.log('Received Data:', receivedData);
  } else {
    console.log('No navigation state data found');
  }
}

    


     
}
