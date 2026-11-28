import { Component, signal } from '@angular/core';
import { IStudent, Student } from '../services/student';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-students',
  imports: [CommonModule],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students {
  constructor(private studentService: Student) {}
  students = signal<IStudent[]>([]);

  loadStudents() {
    this.studentService.fetchStudents().subscribe((data) => {
      this.students.set(data)
      console.log('Students loaded:', data);
    });
  }

  ngOnInit() {
    this.loadStudents();
  }
}
