import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course';
@Component({
  selector: 'app-mngcourses',
  imports: [CommonModule, FormsModule],
  templateUrl: './mngcourses.component.html',
  styleUrl: './mngcourses.component.css'
})
export class MngcoursesComponent implements OnInit {

  course: Course = new Course();

  courses: Course[] = [];

  selectedFile: File | null = null;

  loading: boolean = false;

  message: string = '';

  errorMessage: string = '';
  SERVER_IMAGE_URL = 'http://localhost:5000/';
  constructor(private courseService: CourseService) { }

  ngOnInit(): void {
    this.getAllCourses();
  }

  // Select Image
  onFileSelected(event: Event): void {

    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {

      this.selectedFile = input.files[0];

    }
  }

  // Add Course
  addCourse(): void {

    if (!this.course.name ||
      !this.course.duration ||
      !this.course.fees ||
      !this.course.syllabus ||
      !this.selectedFile) {

      this.errorMessage = "Please fill all fields and select an image.";

      return;
    }

    const formData = new FormData();

    formData.append('name', this.course.name);

    formData.append('duration', this.course.duration);

    formData.append('fees', this.course.fees.toString());

    formData.append('syllabus', this.course.syllabus);

    formData.append('file', this.selectedFile);

    this.loading = true;

    this.courseService.addcourse(formData).subscribe({

      next: (response) => {

        this.message = response.message;

        this.errorMessage = '';

        this.course = new Course();

        this.selectedFile = null;

        this.getAllCourses();

        this.loading = false;

      },

      error: (err) => {

        this.errorMessage = err.error?.message || "Unable to add course.";

        this.loading = false;

      }

    });

  }

  // Get All Courses
  getAllCourses(): void {

    this.courseService.allcourses().subscribe({

      next: (response) => {

        this.courses = response.courses;

      },

      error: (err) => {

        console.log("Error fetching courses", err);

      }

    });

  }

  // Delete Course
  deleteCourse(id?: string): void {

    if (!id) {
      return;
    }

    const confirmDelete = confirm(
      "Are you sure you want to delete this course?"
    );

    if (confirmDelete) {

      this.courseService.deletecourse(id).subscribe({

        next: () => {

          this.message = "Course deleted successfully.";

          this.errorMessage = '';

          this.getAllCourses();

        },

        error: (err) => {

          this.errorMessage = "Unable to delete course.";

        }

      });

    }

  }

}