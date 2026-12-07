import { Component, input, output } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { Student } from '../models/student.model';
import { StatusLabelPipe } from '../pipes/status-label-pipe';
@Component({
  selector: 'app-student-details',
  imports: [TitleCasePipe, StatusLabelPipe],
  templateUrl: './student-details.html',
})
export class StudentDetails {
  student = input.required<Student>();   // parent -> child
  back = output<void>();                 // child -> parent

  onBack() {
    this.back.emit();
  }
}