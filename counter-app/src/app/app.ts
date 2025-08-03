import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('counter-app');

  count:number = 0;

  handleCounter(val:string){
    if(val=="minus"){
      this.count--
      if(this.count<0){
          this.count=0
      }
    }else if(val=="plus"){
      this.count++;
    }else{
      this.count = 0;
    }
  }
}
