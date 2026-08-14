import { Component, inject } from '@angular/core';
import {AccountService} from '../../shared/account.service';
import {NgIf} from '@angular/common';
import {Router} from '@angular/router';
import { ReactiveFormsModule,  FormGroup, FormControl, FormArray, Validators } from '@angular/forms';

@Component({
  selector: 'app-checking-account',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './checking-account.component.html',
  styleUrl: './checking-account.component.css'
})
export class CheckingAccountComponent {
    checkingAccountNumber: string;
    checkingBalance: number;
    withdrawalForm!: FormGroup;
    depositForm!: FormGroup;
    showWithdrawalForm: boolean = false
    showDepositForm: boolean = false
    private router = inject(Router);
  
    constructor(private accountService: AccountService) {
      this.checkingBalance = this.accountService.getCheckingBalance();
      this.checkingAccountNumber = this.accountService.checkingAccountNumber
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
        this.accountService.updateCheckingBalance(-amount);
        this.checkingBalance = this.accountService.getCheckingBalance();
        this.withdrawalForm.reset();
        this.showWithdrawalForm = false;
      }
    }
  
    onSubmitDeposit() {
      if (this.depositForm.valid) { 
        const amount = Number(this.depositForm.value.amount);
        this.accountService.updateCheckingBalance(amount);
        this.checkingBalance = this.accountService.getCheckingBalance();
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
