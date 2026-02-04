
import { Component, OnInit } from '@angular/core';
import { SmartGridComponent } from './components/smart-grid/smart-grid.component';
import { MockApiService } from './services/mock-api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SmartGridComponent],
  template: `
    <h2>Employee Task Table</h2>
    <smart-grid
      [columns]="columns"
      [data]="rows">
    </smart-grid>
  `
})
export class AppComponent implements OnInit {
  rows: any[] = [];
  columns = [
    { field: 'name', header: 'Emp. Name' },
    { field: 'taskId', header: 'Task ID' },
    { field: 'task', header: 'Task Details' },
    { field: 'start', header: 'Start Date' },
    { field: 'end', header: 'End Date' },
    { field: 'status', header: 'Status' }
  ];

  constructor(private api: MockApiService) {}

  ngOnInit() {
    this.api.getEmployees().subscribe(r => this.rows = r);
  }
}
