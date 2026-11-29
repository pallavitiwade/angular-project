import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  hello = 'angular-project';

  skills:Array<string>= ['JavaScript', 'TypeScript', 'Angular'];

productImage='https://images.unsplash.com/photo-1791074466046-dcccdc12f3d4?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'

isDisabled=false

}
