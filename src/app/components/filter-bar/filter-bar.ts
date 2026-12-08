import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePicker } from 'primeng/datepicker';
import { Select } from 'primeng/select';

@Component({
  selector: 'app-filter-bar',
  imports: [FormsModule, DatePicker, Select],
  templateUrl: './filter-bar.html',
  styleUrl: './filter-bar.scss',
})
export class FilterBarComponent {
  fromDate: Date | null = new Date(2024, 4, 27);
  toDate: Date | null = new Date(2024, 4, 27);
  category: string | null = null;
  service: string | null = null;
  readonly searchApplied = output<void>();

  readonly categories = [
    { label: 'All Categories', value: 'all' },
    { label: 'Income', value: 'income' },
    { label: 'Outcome', value: 'outcome' },
  ];
  readonly services = [
    { label: 'All Services', value: 'all' },
    { label: 'Service 1', value: '1' },
    { label: 'Service 2', value: '2' },
    { label: 'Service 3', value: '3' },
    { label: 'Service 4', value: '4' },
  ];
}
