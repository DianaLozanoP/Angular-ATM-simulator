import { Component, inject } from '@angular/core';
import {AccountService} from '../../shared/account.service';
import {NgIf, NgFor} from '@angular/common';
import {Router} from '@angular/router';
import { ReactiveFormsModule,  FormGroup, FormControl, FormArray, Validators } from '@angular/forms';

@Component({
  selector: 'app-main-menu',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, NgFor],
  templateUrl: './main-menu.component.html',
  styleUrl: './main-menu.component.css'
})
export class MainMenuComponent {
  checkingBalance: number;
  savingsBalance: number;
  withdrawalForm!: FormGroup;
  depositForm!: FormGroup;
  accountType = ['checking', 'savings'];
  showWithdrawalForm: boolean = false
  showDepositForm: boolean = false
  private router = inject(Router);

  constructor(private accountService: AccountService) {
    this.checkingBalance = this.accountService.getCheckingBalance();
    this.savingsBalance = this.accountService.getSavingsBalance();
  }

  ngOnInit() {
    this.withdrawalForm = new FormGroup({
      amount: new FormControl('', [Validators.required]),
      accountType: new FormControl('', [Validators.required])
    });

    this.depositForm = new FormGroup({
      amount: new FormControl('', [Validators.required]),
      accountType: new FormControl('', [Validators.required])
    });
  }

  onSubmitWithdrawal() {
    if (this.withdrawalForm.valid) { 
      if (this.withdrawalForm.value.accountType === 'checking') {
        console.log(this.withdrawalForm.value.amount)
        this.accountService.updateCheckingBalance(-this.withdrawalForm.value.amount);
        this.checkingBalance = this.accountService.getCheckingBalance();
      } else if (this.withdrawalForm.value.accountType === 'savings') {
        this.accountService.updateSavingsBalance(-this.withdrawalForm.value.amount);
        this.savingsBalance = this.accountService.getSavingsBalance();
      }
      this.withdrawalForm.reset();
      this.showWithdrawalForm = false;
    }
  }

  onSubmitDeposit() {
    if (this.depositForm.valid) { 
      if (this.depositForm.value.accountType === 'checking') {
        this.accountService.updateCheckingBalance(this.depositForm.value.amount);
        this.checkingBalance = this.accountService.getCheckingBalance();
      } else if (this.depositForm.value.accountType === 'savings') {
        this.accountService.updateSavingsBalance(this.depositForm.value.amount);
        this.savingsBalance = this.accountService.getSavingsBalance();
      }
      this.depositForm.reset();
      this.showDepositForm = false;
    }
  }

  logOut() {
    console.log('User logged out');
    this.router.navigate(['/access']);
  }
}
