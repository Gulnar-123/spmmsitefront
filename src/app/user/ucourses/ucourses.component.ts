import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Course } from '../../models/course';
import { CourseService } from '../../services/course.service';


@Component({
  selector: 'app-ucourses',
  imports: [CommonModule],
  templateUrl: './ucourses.component.html',
  styleUrl: './ucourses.component.css'
})
export class UcoursesComponent implements OnInit {
  courses: Course[] = [];

  loading: boolean = false;

  errorMessage: string = '';

  SERVER_IMAGE_URL = 'http://localhost:5000/';

  constructor(private courseService: CourseService, private router: Router) { }


  ngOnInit(): void {

    this.getAllCourses();

  }


  // Fetch all courses from backend

  getAllCourses(): void {

    this.loading = true;

    this.courseService.allcourses().subscribe({

      next: (response) => {

        this.courses = response.courses || [];

        this.loading = false;

      },

      error: (err) => {

        console.log(err);

        this.errorMessage = 'Unable to load courses. Please try again later.';

        this.loading = false;

      }

    });

  }
  admit() {
    this.router.navigate(['/user/admission'])
  }
}
