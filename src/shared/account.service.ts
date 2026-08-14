import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class AccountService {

  constructor() { }
  
  checkingBalance: number = 1000; //To start with 1k
  savingsBalance: number = 15000; //To start with 15k
  checkingAccountNumber: string = '1234567890';
  savingsAccountNumber: string = '0987654321';
  // Add methods to get and update balances

  getCheckingBalance(): number {
    return this.checkingBalance;
  }

  getSavingsBalance(): number {
    return this.savingsBalance;
  }

  updateCheckingBalance(amount: number): void {
    this.checkingBalance += amount;
  }

  updateSavingsBalance(amount: number): void {
    this.savingsBalance += amount;
  }
}
