import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const Months: string[] = [
    'January', 'February', 'March', 'April', 'May', 'June', 
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

export const IncomeCategory: Record<string, any>[] =[
  { category: 'FFA', percentage: 0 },
  { category: 'LTSS', percentage: 0 },
  { category: 'EDUC', percentage: 0 },
  { category: 'GIVE', percentage: 0 },
  { category: 'PLAY', percentage: 0 },
  { category: 'NEC', percentage: 0 }
];

export const CATEGORY_ICONS = [
    { label: 'Food', value: 'restaurant' },
    { label: 'Groceries', value: 'shopping_cart' },
    { label: 'Transportation', value: 'directions_car' },
    { label: 'Fuel', value: 'local_gas_station' },
    { label: 'Housing', value: 'home' },
    { label: 'Utilities', value: 'bolt' },
    { label: 'Shopping', value: 'shopping_bag' },
    { label: 'Health', value: 'favorite' },
    { label: 'Entertainment', value: 'movie' },
    { label: 'Travel', value: 'flight' },
    { label: 'Education', value: 'school' },
    { label: 'Salary', value: 'payments' },
    { label: 'Investment', value: 'trending_up' },
    { label: 'Savings', value: 'savings' },
    { label: 'Insurance', value: 'shield' },
    { label: 'Gift', value: 'card_giftcard' },
    { label: 'Pet', value: 'pets' },
    { label: 'Others', value: 'category' }
];

export const CATEGORY_COLORS = [
  { name: 'Red', value: '#EF5350' },
  { name: 'Deep Orange', value: '#FF7043' },
  { name: 'Orange', value: '#FFA726' },
  { name: 'Yellow', value: '#FBC02D' },
  { name: 'Green', value: '#66BB6A' },
  { name: 'Teal', value: '#26A69A' },
  { name: 'Blue', value: '#42A5F5' },
  { name: 'Indigo', value: '#5C6BC0' },
  { name: 'Purple', value: '#7E57C2' },
  { name: 'Pink', value: '#EC407A' },
  { name: 'Brown', value: '#8D6E63' },
  { name: 'Blue Grey', value: '#78909C' },
];

