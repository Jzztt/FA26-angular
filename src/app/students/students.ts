import { Component, signal } from '@angular/core';
import { IStudent, Student } from '../services/student';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-students',
  imports: [CommonModule, RouterLink],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students {
  constructor(private studentService: Student) { }
  students = signal<IStudent[]>([]);

  loadStudents() {
    this.studentService.fetchStudents().subscribe((data) => {
      this.students.set(data)
      console.log('Students loaded:', data);
    });
  }
  deleteStudent(id: number) {
    this.studentService.deleteStudent(id).subscribe(() => {
      this.loadStudents();
    });
  }

  ngOnInit() {
    this.loadStudents();
  }
}
