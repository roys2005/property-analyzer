/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Property {
  id: string;
  address: string;
  city: string;
  state: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  type: string;
  estYield: number;
}

export interface CalculatorInputs {
  purchasePrice: number;
  downPaymentPercent: number;
  interestRate: number;
  term: number;
  monthlyRent: number;
  taxes: number;
  insurance: number;
  hoa: number;
  vacancyRate: number;
  maintenanceReserve: number;
}

export interface SavedDeal extends Property {
  cashFlow: number;
  capRate: number;
  cocReturn: number;
  maintenanceReserve: number;
  status: 'High Priority' | 'Watching' | 'Under Contract';
}

export interface UserSettings {
  name: string;
  email: string;
  defaultDownPayment: number;
  defaultInterestRate: number;
  maintenanceReserve: number;
  currency: 'USD' | 'EUR' | 'GBP';
  darkMode: boolean;
}
