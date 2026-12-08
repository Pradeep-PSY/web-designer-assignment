import { Component, input, output } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  imports: [NgOptimizedImage],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class SidebarComponent {
  readonly collapsed = input(false);
  readonly mobileOpen = input(false);
  readonly darkMode = input(false);
  readonly collapsedChange = output<void>();
  readonly mobileClose = output<void>();
  readonly darkModeChange = output<void>();

  readonly primaryItems = [
    { label: 'Dashboard', icon: 'pi pi-th-large', active: true },
    { label: 'Analytics', icon: 'pi pi-chart-bar' },
    { label: 'My Wallet', icon: 'pi pi-wallet' },
    { label: 'Account', icon: 'pi pi-user' },
    { label: 'Settings', icon: 'pi pi-cog' },
  ];

  readonly secondaryItems = [
    { label: 'Security', icon: 'pi pi-shield' },
    { label: 'Help Center', icon: 'pi pi-info-circle' },
  ];
}
