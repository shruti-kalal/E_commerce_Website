import { CommonModule, JsonPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [CommonModule,FormsModule, JsonPipe, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit{

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.reactiveUserForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      gender: ['', Validators.required]
    });
  }
  // ---------------- Template Driven ----------------
  tdUser = { name: '', email: '', gender: '' };

  onTemplateSubmit(tdForm: NgForm) {
    if (tdForm.valid) {
      console.log('Template-Driven Form Submitted:', tdForm.value);
      alert('Template-Driven Form Submitted Successfully!');
      tdForm.reset();
    }
  }

  // ---------------- Reactive ----------------
  // Reactive Form variable (declare type but no value yet)
  reactiveUserForm!: FormGroup;



  onReactiveSubmit() {
    if (this.reactiveUserForm.valid) {
      console.log('Reactive Form Submitted:', this.reactiveUserForm.value);
      alert('Reactive Form Submitted Successfully!');
      this.reactiveUserForm.reset();
    }
  }

}
