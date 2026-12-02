import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Admission } from '../../models/admission';
import { AdmissionService } from '../../services/admission.service';
import { CourseService } from '../../services/course.service';

@Component({
  selector: 'app-admission',
  imports: [CommonModule, FormsModule],
  templateUrl: './admission.component.html',
  styleUrl: './admission.component.css'
})
export class AdmissionComponent implements OnInit {

  admission: Admission = new Admission();

  courses: any[] = [];

  loading: boolean = false;

  loadingCourses: boolean = false;

  successMessage: string = '';

  errorMessage: string = '';

  constructor(
    private admissionService: AdmissionService,
    private courseService: CourseService
  ) { }


  ngOnInit(): void {

    this.getCourses();

  }


  // Get Available Courses

  getCourses(): void {

    this.loadingCourses = true;

    this.courseService.allcourses().subscribe({

      next: (response) => {

        this.courses = response.courses || [];

        this.loadingCourses = false;

      },

      error: (err) => {

        console.log(err);

        this.errorMessage = 'Unable to load courses.';

        this.loadingCourses = false;

      }

    });

  }


  // Submit Admission Form

  submitAdmission(): void {

    this.successMessage = '';

    this.errorMessage = '';

    if (
      !this.admission.studentname.trim() ||
      !this.admission.email.trim() ||
      !this.admission.coursename ||
      !this.admission.collegename.trim()
    ) {

      this.errorMessage = 'Please fill all fields.';

      return;

    }


    // Email Validation

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(this.admission.email)) {

      this.errorMessage = 'Please enter a valid email address.';

      return;

    }


    this.loading = true;


    this.admissionService.addadmission(this.admission).subscribe({

      next: (response) => {

        this.successMessage = response.message ||
          'Admission submitted successfully!';

        this.admission = new Admission();

        this.loading = false;

      },

      error: (err) => {

        this.errorMessage = err.error?.message ||
          'Unable to submit admission. Please try again.';

        this.loading = false;

      }

    });

  }

}