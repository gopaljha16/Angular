import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from './login/login';
import { Signup } from "./signup/signup";
import { Profile } from "./profile/login";

@Component({
  selector: 'app-root',
  imports: [Login, Signup, Profile],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = "This is my first Angular application";
  name = "Gopal";
  x=10;
  y=10;

  //we can directly write is  becuase it's in the class so no need to write the fucntion 
  handleClick(){
    console.log("Function is Clicked")
    this.clickMe(); // we should use this because we are inthe clas and we need to say which function is this. specifies it's in this class only
  }


  // fucnction call inside fucntion 
  clickMe(){
    console.log("Inside function is called")
  }


  //data types in typescript
  firstName:string= "Gopal"; // like this we can make or direct firstName also we can use becuase typescript can automaitcally it can idenryty by there value i can do 

  //outside we can use the varible property are name="Gopal jha" 
  //varibles whci hcannot be used in the outside it will giv ethe error
  updateVal(a:number,b:number){
    console.log(a+b);
  }
}
