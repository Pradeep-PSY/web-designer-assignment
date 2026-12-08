import { Component } from '@angular/core';

interface Transaction {
  name: string;
  initials: string;
  date: string;
  amount: string;
  status: 'In Progress' | 'Complete';
  tone: string;
}

@Component({
  selector: 'app-transaction-report',
  templateUrl: './transaction-report.html',
  styleUrl: './transaction-report.scss',
})
export class TransactionReportComponent {
  readonly transactions: Transaction[] = [
    { name: 'ByeWind', initials: 'BW', date: 'Jun 24, 2025', amount: '$842.00', status: 'In Progress', tone: 'tone-purple' },
    { name: 'Natali Craig', initials: 'NC', date: 'Mar 10, 2025', amount: '$381.00', status: 'Complete', tone: 'tone-dark' },
    { name: 'Andi Lane', initials: 'AL', date: 'Feb 18, 2025', amount: '$524.00', status: 'Complete', tone: 'tone-blue' },
    { name: 'Drew Cano', initials: 'DC', date: 'Jan 12, 2025', amount: '$210.00', status: 'In Progress', tone: 'tone-orange' },
  ];
}
