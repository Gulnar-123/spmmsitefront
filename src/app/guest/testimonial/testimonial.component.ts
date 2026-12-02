import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Feedback } from '../../models/feedback';
import { FeedbackService } from '../../services/feedback.service';

@Component({
  selector: 'app-testimonial',
  imports: [CommonModule],
  templateUrl: './testimonial.component.html',
  styleUrl: './testimonial.component.css'
})
export class TestimonialComponent implements OnInit {

  feedbacks: Feedback[] = [];

  loading: boolean = false;

  errorMessage: string = '';

  constructor(private feedbackService: FeedbackService) { }

  ngOnInit(): void {
    this.getAllFeedbacks();
  }

  // Get all student feedback
  getAllFeedbacks(): void {

    this.loading = true;

    this.feedbackService.allfeedbacks().subscribe({

      next: (response) => {

        this.feedbacks = response.feedbacks || [];

        this.loading = false;

      },

      error: (err) => {

        console.log(err);

        this.errorMessage = 'Unable to load testimonials.';

        this.loading = false;

      }

    });

  }

  // Generate student initials
  getInitials(name: string): string {

    if (!name) return 'S';

    return name
      .trim()
      .split(' ')
      .filter(word => word.length > 0)
      .map(word => word.charAt(0).toUpperCase())
      .slice(0, 2)
      .join('');

  }

}