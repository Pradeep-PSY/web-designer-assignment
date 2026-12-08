import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SidebarComponent } from './components/sidebar/sidebar';
import { FilterBarComponent } from './components/filter-bar/filter-bar';
import { ChartsComponent } from './components/charts/charts';
import { TransactionReportComponent } from './components/transaction-report/transaction-report';

@Component({
  selector: 'app-root',
  imports: [
    FormsModule,
    SidebarComponent,
    FilterBarComponent,
    ChartsComponent,
    TransactionReportComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  readonly sidebarCollapsed = signal(false);
  readonly mobileSidebarOpen = signal(false);
  readonly darkMode = signal(false);
  readonly searchTerm = signal('');
  readonly filterMessage = signal('');

  readonly summaryCards = [
    { label: 'Total Balance', value: '$632.000', change: '+1.29%', trend: 'up', icon: 'pi pi-wallet', tone: 'orange' },
    { label: 'Total Income', value: '$592.000', change: '+1.29%', trend: 'down', icon: 'pi pi-dollar', tone: 'purple' },
    { label: 'Total Savings', value: '$354.000', change: '+1.29%', trend: 'up', icon: 'pi pi-credit-card', tone: 'green' },
    { label: 'Total Expenses', value: '$238.000', change: '+1.29%', trend: 'down', icon: 'pi pi-dollar', tone: 'red' },
  ];

  toggleSidebar(): void {
    this.sidebarCollapsed.update((value) => !value);
  }

  toggleMobileSidebar(): void {
    this.mobileSidebarOpen.update((value) => !value);
  }

  closeMobileSidebar(): void {
    this.mobileSidebarOpen.set(false);
  }

  toggleDarkMode(): void {
    this.darkMode.update((value) => !value);
  }

  applyFilters(): void {
    this.filterMessage.set('Filters applied');
  }
}
