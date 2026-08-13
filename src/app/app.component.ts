import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AccessPageComponent } from "./access-page/access-page.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, AccessPageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'atm';
}
