
import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'smart-grid',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './smart-grid.component.html',
  styleUrls: ['./smart-grid.component.css']
})
export class SmartGridComponent implements OnInit {

  @Input() columns: any[] = [];
  @Input() data: any[] = [];
  @Input() pageSize = 5;

  searchText = '';
  filteredData: any[] = [];
  pagedData: any[] = [];
  currentPage = 1;
  totalPages = 1;

  ngOnInit() {
    this.applyFilters();
  }

  applyFilters() {
    this.filteredData = this.data.filter(row =>
      JSON.stringify(row).toLowerCase().includes(this.searchText.toLowerCase())
    );
    this.totalPages = Math.ceil(this.filteredData.length / this.pageSize);
    this.changePage(1);
  }

  changePage(page: number) {
    if (this.totalPages === 0) {
      this.currentPage = 1;
      this.pagedData = [];
      return;
    }
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    const start = (page - 1) * this.pageSize;
    this.pagedData = this.filteredData.slice(start, start + this.pageSize);
  }

  get pageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  statusClass(value: string): string {
    const normalized = (value || '').toLowerCase();
    if (normalized.includes('complete')) return 'status success';
    if (normalized.includes('progress')) return 'status info';
    if (normalized.includes('fail')) return 'status danger';
    return 'status';
  }

  view(row: any) {
    alert('View: ' + row.name);
  }

  edit(row: any) {
    alert('Edit: ' + row.name);
  }

  delete(row: any) {
    alert('Delete: ' + row.name);
  }
}
