import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { RouterModule } from '@angular/router';

import { forkJoin } from 'rxjs';

import { UserService } from '../../services/user.service';

import { CourseService } from '../../services/course.service';

import { AdmissionService } from '../../services/admission.service';

import { FeedbackService } from '../../services/feedback.service';

import { User } from '../../models/user';

import { Course } from '../../models/course';

import { Admission } from '../../models/admission';

import { Feedback } from '../../models/feedback';


@Component({

  selector: 'app-dashboard',

  standalone: true,

  imports: [CommonModule, RouterModule],

  templateUrl: './dashboard.component.html',

  styleUrl: './dashboard.component.css'

})


export class DashboardComponent implements OnInit {


  // Data Arrays

  users: User[] = [];

  courses: Course[] = [];

  admissions: Admission[] = [];

  feedbacks: Feedback[] = [];


  // Dashboard Statistics

  totalUsers: number = 0;

  totalCourses: number = 0;

  totalAdmissions: number = 0;

  totalFeedbacks: number = 0;


  // Loading and Error

  loading: boolean = false;

  errorMessage: string = '';


  constructor(

    private userService: UserService,

    private courseService: CourseService,

    private admissionService: AdmissionService,

    private feedbackService: FeedbackService

  ) { }


  ngOnInit(): void {

    this.loadDashboard();

  }


  // ====================================
  // LOAD ALL DASHBOARD DATA
  // ====================================

  loadDashboard(): void {

    this.loading = true;

    this.errorMessage = '';


    forkJoin({

      userResponse: this.userService.allusers(),

      courseResponse: this.courseService.allcourses(),

      admissionResponse: this.admissionService.alladmissions(),

      feedbackResponse: this.feedbackService.allfeedbacks()

    }).subscribe({

      next: (response: any) => {


        // Users

        this.users = response.userResponse.data || [];

        // Count only registered students/users, not admin accounts

        this.totalUsers = this.users.filter(
          (u: User) => u.role === 'user'
        ).length;


        // Courses

        this.courses = response.courseResponse.courses || [];

        this.totalCourses = this.courses.length;


        // Admissions

        this.admissions = response.admissionResponse.admissions || [];

        this.totalAdmissions = this.admissions.length;


        // Feedback

        this.feedbacks = response.feedbackResponse.feedbacks || [];

        this.totalFeedbacks = this.feedbacks.length;


        this.loading = false;

      },

      error: (err) => {

        console.log('Dashboard Error:', err);

        this.errorMessage =
          'Unable to load dashboard data. Please check your backend APIs.';

        this.loading = false;

      }

    });

  }


  // ====================================
  // RECENT USERS
  // ====================================

  getRecentUsers(): User[] {

    return this.users
      .filter(u => u.role === 'user')
      .slice(0, 5);

  }


  // ====================================
  // RECENT ADMISSIONS
  // ====================================

  getRecentAdmissions(): Admission[] {

    return this.admissions.slice(0, 5);

  }


  // ====================================
  // RECENT FEEDBACK
  // ====================================

  getRecentFeedbacks(): Feedback[] {

    return this.feedbacks.slice(0, 5);

  }


  // ====================================
  // FORMAT DATE
  // ====================================

  formatDate(date?: string): string {

    if (!date) {

      return 'N/A';

    }

    return new Date(date).toLocaleDateString('en-IN');

  }


  // ====================================
  // GET USER INITIALS
  // ====================================

  getInitials(name: string): string {

    if (!name) return 'U';

    return name
      .trim()
      .split(' ')
      .filter(word => word.length > 0)
      .map(word => word.charAt(0).toUpperCase())
      .slice(0, 2)
      .join('');

  }

}