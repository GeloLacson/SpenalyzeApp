import { NgModule, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgChartsModule, BaseChartDirective } from 'ng2-charts';
import { Chart, ChartData, ChartOptions, Title, Tooltip, Legend, LineController, LineElement, PointElement, LinearScale, CategoryScale, BarController, BarElement, PieController, ArcElement } from 'chart.js';

// --- Chart.js registration
Chart.register(
  Title,
  Tooltip,
  Legend,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  BarController,
  BarElement,
  PieController,
  ArcElement
);

// --- Line Chart
@Component({
  selector: 'app-line-chart',
  standalone: true,
  imports: [BaseChartDirective],
  template: `<canvas baseChart [data]="data" [options]="options" type="line"></canvas>`
})
export class LineChartComponent {
  @Input() data!: ChartData<'line'>;
  @Input() options!: ChartOptions<'line'>;
}

// --- Bar Chart
@Component({
  selector: 'app-bar-chart',
  standalone: true,
  imports: [BaseChartDirective],
  template: `<canvas baseChart [data]="data" [options]="options" type="bar"></canvas>`
})
export class BarChartComponent {
  @Input() data!: ChartData<'bar'>;
  @Input() options!: ChartOptions<'bar'>;
}

// --- Pie Chart
@Component({
  selector: 'app-pie-chart',
  standalone: true,
  imports: [BaseChartDirective],
  template: `<canvas baseChart [data]="data" [options]="options" type="pie"></canvas>`
})
export class PieChartComponent {
  @Input() data!: ChartData<'pie'>;
  @Input() options!: ChartOptions<'pie'>;
}

// --- Module (one import lang sa dashboard)
@NgModule({
  declarations: [LineChartComponent, BarChartComponent, PieChartComponent],
  imports: [CommonModule, NgChartsModule],
  exports: [LineChartComponent, BarChartComponent, PieChartComponent]
})
export class ChartsModule {}
