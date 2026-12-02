import { Component } from '@angular/core';
import { User } from '../../models/user';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-signup',
  imports: [FormsModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {
  user: User = new User()
  constructor(private us: UserService) {

  }
  submitdata() {
    this.user.role = "user"
    this.us.register(this.user).subscribe(data => {
      alert(data.message)
    })
  }
}
