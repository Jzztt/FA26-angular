import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Student } from '../services/student';

@Component({
  selector: 'app-student-update',
  imports: [ReactiveFormsModule],
  templateUrl: './student-update.html',
  styleUrl: './student-update.css',
})
export class StudentUpdate {
  id: number = 0;
  studentForm: FormGroup;
  private routers = inject(Router);

  constructor(
    private router: ActivatedRoute,
    private fb: FormBuilder,
    private studentService: Student
  ) {
    this.studentForm = this.fb.group({
      name: '',
      email: '',
      mssv: ''
    });
  }
  onSubmit() {
    this.studentService.updateStudent(this.studentForm.value, this.id).subscribe(() => {
      this.routers.navigate(['/students'])
    })
  }

  ngOnInit() {
    this.router.params.subscribe((params) => {
      this.id = params['id'];
    });
    this.studentService.getStudentById(this.id).subscribe((data) => {
      this.studentForm.patchValue(data)
    })
  }
}
