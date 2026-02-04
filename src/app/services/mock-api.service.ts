
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MockApiService {
  getEmployees(): Observable<any[]> {
    return of([
      { name: 'John Peterson', taskId: 'TID002501', task: 'Frontend Development', start: '09/12/2018', end: '09/15/2018', status: 'Completed' },
      { name: 'Bruce Willis', taskId: 'TID002502', task: 'Wordpress Theme Dev', start: '09/05/2018', end: '09/10/2018', status: 'Failed' },
      { name: 'Matt Damon', taskId: 'TID002503', task: 'Mobile App Development', start: '09/01/2018', end: '09/08/2018', status: 'Inprogress' }
    ]);
  }
}
