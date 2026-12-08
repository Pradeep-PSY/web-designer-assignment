import { Component } from '@angular/core';
import {
  ChartComponent,
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexYAxis,
  ApexGrid,
  ApexPlotOptions,
  ApexLegend,
  ApexStroke,
  ApexDataLabels,
  ApexNonAxisChartSeries,
  ApexFill,
  ApexResponsive,
} from 'ng-apexcharts';

@Component({
  selector: 'app-charts',
  imports: [ChartComponent],
  templateUrl: './charts.html',
  styleUrl: './charts.scss',
})
export class ChartsComponent {
  readonly barSeries: ApexAxisChartSeries = [
    { name: 'Income', data: [39, 32, 34, 33, 43, 31, 49, 30] },
    { name: 'Outcome', data: [35, 27, 39, 29, 36, 27, 34, 29] },
  ];
  readonly barChart: ApexChart = {
    type: 'bar',
    height: 270,
    toolbar: { show: false },
    fontFamily: 'Inter, sans-serif',
  };
  readonly barXAxis: ApexXAxis = {
    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
    labels: { style: { colors: '#9a9daa', fontSize: '12px' } },
    axisBorder: { show: false },
    axisTicks: { show: false },
  };
  readonly barYAxis: ApexYAxis = {
    min: 10,
    max: 50,
    tickAmount: 4,
    labels: {
      formatter: (value: number) => `${value}K`,
      style: { colors: '#9a9daa', fontSize: '12px' },
    },
  };
  readonly barGrid: ApexGrid = {
    borderColor: '#bfc1c8',
    strokeDashArray: 5,
    position: 'back',
  };
  readonly barPlotOptions: ApexPlotOptions = {
    bar: { columnWidth: '38%', borderRadius: 1, borderRadiusApplication: 'end' },
  };
  readonly barLegend: ApexLegend = { show: false };
  readonly barDataLabels: ApexDataLabels = { enabled: false };
  readonly barStroke: ApexStroke = { width: 0 };
  readonly barColors = ['#6D4EED', '#ded9fb'];

  readonly donutSeries: ApexNonAxisChartSeries = [36, 24, 22, 18];
  readonly donutChart: ApexChart = {
    type: 'donut',
    height: 210,
    toolbar: { show: false },
  };
  readonly donutPlotOptions: ApexPlotOptions = {
    pie: {
      donut: {
        size: '62%',
        labels: { show: false },
      },
    },
  };
  readonly donutDataLabels: ApexDataLabels = { enabled: false };
  readonly donutLegend: ApexLegend = { show: false };
  readonly donutFill: ApexFill = { colors: ['#6D4EED', '#CABEFC', '#E7E1FF', '#f1f1f4'] };
  readonly donutStroke: ApexStroke = { width: 5, colors: ['#ffffff'] };
  readonly donutResponsive: ApexResponsive[] = [
    {
      breakpoint: 576,
      options: { chart: { height: 230 } },
    },
  ];
}
