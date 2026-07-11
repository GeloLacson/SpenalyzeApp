import { Component, inject } from '@angular/core';
import { ChartOptions, ChartType, ChartData } from 'chart.js';
import { MaterialModule } from '../../../libraries/material.module';
import { BaseChartDirective, provideCharts } from 'ng2-charts';
import { CurrencyPipe } from '@angular/common';


@Component({
  selector: 'app-dashboard',
  imports: [MaterialModule, BaseChartDirective ],
  providers: [provideCharts(), CurrencyPipe],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  private currencyPipe = inject(CurrencyPipe);

  // Raw data
  incomePerMonth = [5000, 5200, 4800, 5100, 5300];
  spendingValues = [1200, 2000, 400, 300, 500];
  savingsValues = [3800, 3200, 4400, 4800, 4800];

  // Totals (calculated in TS)
  totalIncome = this.incomePerMonth.reduce((a, b) => a + b, 0);
  totalSpending = this.spendingValues.reduce((a, b) => a + b, 0);
  totalSavings = this.savingsValues.reduce((a, b) => a + b, 0);

  // Formatted totals using CurrencyPipe
  totalIncomeFormatted = this.currencyPipe.transform(this.totalIncome, 'USD', 'symbol');
  totalSpendingFormatted = this.currencyPipe.transform(this.totalSpending, 'USD', 'symbol');
  totalSavingsFormatted = this.currencyPipe.transform(this.totalSavings, 'USD', 'symbol');

  // Chart data for Income
  incomeChartData: ChartData<'line'> = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    datasets: [
      {
        label: 'Income',
        data: this.incomePerMonth,
        borderColor: 'green',
        backgroundColor: 'rgba(0, 255, 0, 0.3)',
        fill: true,
        tension: 0.3
      }
    ]
  };

  incomeChartOptions: ChartOptions<'line'> = {
    responsive: true,
    plugins: { legend: { display: true } },
    scales: { y: { beginAtZero: true } }
  };

  // Chart data for Spending
  spendingChartData: ChartData<'bar'> = {
    labels: ['Food', 'Transport', 'Rent', 'Entertainment', 'Other'],
    datasets: [
      {
        label: 'Spending',
        data: this.spendingValues,
        backgroundColor: ['red', 'orange', 'blue', 'purple', 'grey']
      }
    ]
  };

  spendingChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    plugins: { legend: { display: true } },
    scales: { y: { beginAtZero: true } }
  };

  // Chart data for Savings
  savingsChartData: ChartData<'pie'> = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    datasets: [
      {
        label: 'Savings',
        data: this.savingsValues,
        backgroundColor: ['green', 'lime', 'teal', 'blue', 'orange']
      }
    ]
  };

  savingsChartOptions: ChartOptions<'pie'> = {
    responsive: true,
    plugins: { legend: { display: true, position: 'right' } }
  };
}
