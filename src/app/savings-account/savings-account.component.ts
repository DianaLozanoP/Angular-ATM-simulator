import { Component, inject } from '@angular/core';
import {AccountService} from '../../shared/account.service';
import {NgIf} from '@angular/common';
import {Router} from '@angular/router';
import { ReactiveFormsModule,  FormGroup, FormControl, FormArray, Validators } from '@angular/forms';

@Component({
  selector: 'app-savings-account',
  standalone: true,
  imports: [NgIf, ReactiveFormsModule],
  templateUrl: './savings-account.component.html',
  styleUrl: './savings-account.component.css'
})
export class SavingsAccountComponent {
  savingsAccountNumber: string;
  savingsBalance: number;
  withdrawalForm!: FormGroup;
  depositForm!: FormGroup;
  showWithdrawalForm: boolean = false
  showDepositForm: boolean = false
  private router = inject(Router);

  constructor(private accountService: AccountService) {
    this.savingsBalance = this.accountService.getSavingsBalance();
    this.savingsAccountNumber = this.accountService.savingsAccountNumber
  }

  ngOnInit() {
    this.withdrawalForm = new FormGroup({
      amount: new FormControl('', [Validators.required])
    });

    this.depositForm = new FormGroup({
      amount: new FormControl('', [Validators.required])
    });
  }

  onSubmitWithdrawal() {
    if (this.withdrawalForm.valid) { 
      const amount = Number(this.withdrawalForm.value.amount);
      this.accountService.updateSavingsBalance(-amount);
      this.savingsBalance = this.accountService.getSavingsBalance();
      this.withdrawalForm.reset();
      this.showWithdrawalForm = false;
    }
  }

  onSubmitDeposit() {
    if (this.depositForm.valid) { 
      const amount = Number(this.depositForm.value.amount);
      this.accountService.updateSavingsBalance(amount);
      this.savingsBalance = this.accountService.getSavingsBalance();
      this.depositForm.reset();
      this.showDepositForm = false;
    }  
  }
  
  onBackToMenu() {
    this.router.navigate(['/main-menu']);
  }
  logOut() {
    console.log('User logged out');
    this.router.navigate(['/access']);
  }
}
