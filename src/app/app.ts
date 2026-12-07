import { Component, signal } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { Student } from './models/student.model';
import { StudentDetails } from './student-details/student-details';
import { StatusLabelPipe } from './pipes/status-label-pipe';
@Component({
  selector: 'app-root',
  imports: [StudentDetails, UpperCasePipe, StatusLabelPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  students = signal<Student[]>([
    { id: 1, name: 'ahmed hassan', email: 'ahmed@example.com', age: 20, department: 'Computer Science', status: 'Active' },
    { id: 2, name: 'sara ali', email: 'sara@example.com', age: 21, department: 'Engineering', status: 'Active' },
    { id: 3, name: 'omar khaled', email: 'omar@example.com', age: 33, department: 'Business', status: 'Inactive' },
    { id: 4, name: 'layla mohamed', email: 'layla@example.com', age: 23, department: 'Medicine', status: 'Active' },
    { id: 5, name: 'youssef ahmed', email: 'youssef@example.com', age: 24, department: 'Architecture', status: 'Inactive' },
    { id: 6, name: 'fatima hassan', email: 'fatima@example.com', age: 25, department: 'Design', status: 'Active' },
    { id: 7, name: 'karim ali', email: 'karim@example.com', age: 16, department: 'Marketing', status: 'Inactive' },
    { id: 8, name: 'nour eldin', email: 'nour@example.com', age: 25, department: 'Law', status: 'Active' },
    { id: 9, name: 'hania khaled', email: 'hania@example.com', age: 30, department: 'Psychology', status: 'Inactive' },
    { id: 10, name: 'tamer ahmed', email: 'tamer@example.com', age: 29, department: 'Education', status: 'Active' }

  ]);

  selectedStudent = signal<Student | null>(null);

  viewStudent(student: Student) {
    this.selectedStudent.set(student);
  }

  backToList() {
    this.selectedStudent.set(null);
  }
}