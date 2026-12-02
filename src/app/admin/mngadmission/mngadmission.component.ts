import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Admission } from '../../models/admission';
import { AdmissionService } from '../../services/admission.service';

@Component({
  selector: 'app-mngadmission',
  imports: [CommonModule, FormsModule],
  templateUrl: './mngadmission.component.html',
  styleUrl: './mngadmission.component.css'
})
export class MngadmissionComponent implements OnInit {

  admissions: Admission[] = [];

  filteredAdmissions: Admission[] = [];

  searchText: string = '';

  loading: boolean = false;

  errorMessage: string = '';

  successMessage: string = '';


  constructor(private admissionService: AdmissionService) { }


  ngOnInit(): void {

    this.getAllAdmissions();

  }


  // Get All Admissions

  getAllAdmissions(): void {

    this.loading = true;

    this.admissionService.alladmissions().subscribe({

      next: (response) => {

        this.admissions = response.admissions || [];

        this.filteredAdmissions = [...this.admissions];

        this.loading = false;

      },

      error: (err) => {

        console.log(err);

        this.errorMessage = 'Unable to load admissions.';

        this.loading = false;

      }

    });

  }


  // Search Admission

  searchAdmission(): void {

    const search = this.searchText.trim().toLowerCase();

    if (!search) {

      this.filteredAdmissions = [...this.admissions];

      return;

    }

    this.filteredAdmissions = this.admissions.filter((a) =>

      a.studentname.toLowerCase().includes(search) ||

      a.email.toLowerCase().includes(search) ||

      a.coursename.toLowerCase().includes(search) ||

      (a.collegename || '').toLowerCase().includes(search)

    );

  }


  // Delete Admission

  deleteAdmission(email: string): void {

    const confirmDelete = confirm(
      'Are you sure you want to delete this admission?'
    );

    if (!confirmDelete) {

      return;

    }

    this.admissionService.deleteadmission(email).subscribe({

      next: () => {

        this.successMessage = 'Admission deleted successfully.';

        this.errorMessage = '';

        this.getAllAdmissions();

      },

      error: (err) => {

        this.errorMessage = 'Unable to delete admission.';

        console.log(err);

      }

    });

  }
  // Count different courses
  getCourseCount(): number {

    return new Set(
      this.admissions.map(a => a.coursename)
    ).size;

  }


  // Format admission date
  getAdmissionDate(a: any): string {

    if (!a.createdAt) {
      return 'N/A';
    }

    return new Date(a.createdAt).toLocaleDateString('en-IN');

  }


}
