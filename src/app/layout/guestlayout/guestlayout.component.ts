import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { FooterComponent } from '../../guest/footer/footer.component';

@Component({
  selector: 'app-guestlayout',
  imports: [RouterLink, RouterOutlet, FooterComponent],
  templateUrl: './guestlayout.component.html',
  styleUrl: './guestlayout.component.css'
})
export class GuestlayoutComponent {

}
