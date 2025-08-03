/* interpolation in angular it's nothing but {{}} by using this we can take the ts.file it accpets becuase it is called by templelateurl , so in the {{}} we can do javascript calculation like 2+2 and comparision 
 Limitation 
->can't use the the for loop directly and other and we can't define the valeu {{name="Gopal"}} it's not possible and increment decerement is also not possible in this  -->

<!-- examples -->
 <p>{{2+2}}</p>
<p>{{2>3}}</p>
<p>{{x+y}}</p>
<!-- <p>{{x++}}</p> // this will not work because we can't do increment and decrement in the template file -->

<!-- Angular cli (command line  interface ) -->
 <!-- Command to develop the application m build and deploy 
  there are many commands like ng generate command which has many sub-class and there many command like ng build i will listing that. down here
  
Commands:
  ng add <collection>            Adds support for an external library to your project.
  ng analytics                   Configures the gathering of Angular CLI usage metrics.
  ng build [project]             Compiles an Angular application or library into an output directory named dist/ at the
                                 given output path.                                                         [aliases: b]
  ng cache                       Configure persistent disk cache and retrieve cache statistics.
  ng completion                  Set up Angular CLI autocompletion for your terminal.
  ng config [json-path] [value]  Retrieves or sets Angular configuration values in the angular.json file for the
                                 workspace.
  ng deploy [project]            Invokes the deploy builder for a specified project or for the default project in the
                                 workspace.
  ng e2e [project]               Builds and serves an Angular application, then runs end-to-end tests.      [aliases: e]
  ng extract-i18n [project]      Extracts i18n messages from source code.
  ng generate                    Generates and/or modifies files based on a schematic.                      [aliases: g]
  ng lint [project]              Runs linting tools on Angular application code in a given project folder.
  ng new [name]                  Creates a new Angular workspace.                                           [aliases: n]
  ng run <target>                Runs an Architect target with an optional custom builder configuration defined in your
                                 project.
  ng serve [project]             Builds and serves your application, rebuilding on file changes.       [aliases: dev, s]
  ng test [project]              Runs unit tests in a project.                                              [aliases: t]
  ng update [packages..]         Updates your workspace and its dependencies. See https://update.angular.dev/.
  ng version                     Outputs Angular CLI version.                                               [aliases: v]

Options:
  --help     Shows a help message for this command in the console.                                             [boolean]
  --version  Show Angular CLI version.                                                                         [boolean]

For more information, see https://angular.dev/cli/.
therse are some of the commands which are used to develop the application and deploy the application and build the application and many more

3: Components:-buildng blocks of the application
Components are the fundamental building blocks of Angular applications. Each component consists of an HTML template, a TypeScript class, and optional CSS styles. Components encapsulate the logic and view of a part of the user interface.

for example: one car which has engine, wheels, body and many more parts like that in angular we have components which are the building blocks of the application and it has html template, typescript class and css styles.

how to create a component in angular
ng generate component component-name
<!-- this command will create a component with the name component-name and it will create a folder with the name component-name and it will create 4 files like component-name.component.ts, component-name.component.html, component-name.component.css, component-name.component.spec.ts -->

Now the files are create in the app so we have to do the changes means we can use the component in the app.html in that now for example you have created the componen

now for using the component app.html we can add the coomponnt name which comes from the login.ts selector <app-login></app-login> call in the and import the component in the app.ts file...
then now then componentes will be visble in the app.html file.. we can seee in he browser and it's works 

for resuing the component we can call  <app-login></app-login> again then it will be visible in the browser and we can use the component as many times as we want in the app.html file.

now the shortcut way for the component creation is 
ng g c component-name
<!-- this command will create a component with the name component-name and it will create a component

we can change the name of calling by changing the selector in the component.ts file like @Component({selector: 'app-login', ...}) and we can call it in the app.html file like <app-login></app-login> -->

4) Make custom component
So for making the custom component we can create that also for creating we can create in the  folder for example profile 
profile->profile.ts -> main in this only we will writing the js and this main ffor importing the component and other thing like html css importing and js writing 

// basically we can write like this also 
import { Component } from "@angular/core";

//the configuration decorator 
@Component({
    selector:'profile',
    template:`<h1>Hello Profile</h1>`

})


export class Profile{
 //here we can write the javascript 
}\

//fucntion call on button 
for creating the button 
<button (onclick)="function_name">Click me</button>

this fucntion will be written in the app.ts or which file your in so we can write and pass the data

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


  //define data type in angular/typescript
we need defie the type becuase an user or someone can write the any type ofadata we can impliclty we have to write the data type typescript does it automatically by there value 

  //data types in typescript
  firstName:string= "Gopal"; // like this we can make or direct firstName also we can use becuase typescript can automaitcally it can idenryty by there value i can do 

  //outside we can use the varible property are name="Gopal jha" 
  //varibles whci hcannot be used in the outside it will giv ethe error
  updateVal(a:number,b:number){
    console.log(a+b);
  }

  

*/