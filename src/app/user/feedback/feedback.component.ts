import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';
import { Feedback } from '../../models/feedback';
import { FeedbackService } from '../../services/feedback.service';



@Component({

  selector: 'app-feedback',

  standalone: true,

  imports: [CommonModule, FormsModule],

  templateUrl: './feedback.component.html',

  styleUrl: './feedback.component.css'

})

export class FeedbackComponent {

  feedback: Feedback = new Feedback();

  successMessage: string = '';

  errorMessage: string = '';

  loading: boolean = false;

  constructor(private feedbackService: FeedbackService) { }


  // Submit Feedback

  submitFeedback(): void {

    this.successMessage = '';

    this.errorMessage = '';

    if (
      !this.feedback.studentname.trim() ||
      !this.feedback.email.trim() ||
      !this.feedback.message.trim()
    ) {

      this.errorMessage = 'Please fill all fields.';

      return;

    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.feedback.email)) {

      this.errorMessage = 'Please enter a valid email address.';

      return;

    }

    this.loading = true;

    this.feedbackService.addfeedback(this.feedback).subscribe({

      next: (response) => {

        this.successMessage = response.message ||
          'Thank you! Your feedback has been submitted successfully.';

        this.feedback = new Feedback();

        this.loading = false;

      },

      error: (err) => {

        this.errorMessage = err.error?.message ||
          'Unable to submit feedback. Please try again.';

        this.loading = false;

      }

    });

  }

}