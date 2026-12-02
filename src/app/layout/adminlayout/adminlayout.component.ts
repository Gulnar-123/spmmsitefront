import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-adminlayout',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './adminlayout.component.html',
  styleUrl: './adminlayout.component.css'
})
export class AdminlayoutComponent {
  constructor(private router: Router) {

  }
  logout() {
    localStorage.removeItem("user")
    localStorage.removeItem("token")
    localStorage.removeItem("role")
    this.router.navigate(["/"])
  }
}
