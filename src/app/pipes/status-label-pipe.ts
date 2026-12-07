import { Pipe, PipeTransform } from '@angular/core';
import { Student } from '../models/student.model';


@Pipe({
  name: 'statusLabel',
})

export class StatusLabelPipe implements PipeTransform {
  transform(status: Student['status']): string {
    return status === 'Active' ? '✅ Active' : '⛔ Inactive';
  }
}
