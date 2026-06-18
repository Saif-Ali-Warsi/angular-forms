import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { noSpaceValidator } from '../../core/validators/no-space-validator';
import { ageVerification } from '../../core/validators/age-validator';
import { strongPasswordValidator } from '../../core/validators/password-validator';
import { passwordMatchValidator } from '../../core/validators/password-match';

@Component({
  selector: 'app-registration-form',
  imports: [ReactiveFormsModule],
  templateUrl: './registration-form.html',
  styleUrl: './registration-form.scss',
})
export class RegistrationForm {

  fb = inject(FormBuilder);

  userRegistrationForm = this.fb.group(
    {
      name: ['', [
        Validators.required,
        Validators.minLength(3),
        noSpaceValidator
      ]],

      email: ['', [
        Validators.required,
        Validators.email
      ]],

      age: ['', [
        Validators.required,
        ageVerification
      ]],

      skills: this.fb.array([
        this.fb.control('', Validators.required)
      ]),

      password: ['', [
        Validators.required,
        Validators.minLength(6),
        strongPasswordValidator
      ]],

      confirmPassword: ['', [
        Validators.required
      ]]
    },
    {
      validators: passwordMatchValidator
    }

  )

  get name() {
    return this.userRegistrationForm.get('name')
  }

  get email() {
    return this.userRegistrationForm.get('email')
  }

  get age() {
    return this.userRegistrationForm.get('age')
  }

  get skills() {
    return this.userRegistrationForm.get('skills') as FormArray;
  }

  get password() {
    return this.userRegistrationForm.get('password')
  }

  get confirmPassword() {
    return this.userRegistrationForm.get('confirmPassword')
  }

  addSkill() {
    this.skills.push(this.fb.control(''))
  }

  removeSkill(index: number) {
    this.skills.removeAt(index)
  }

  onSubmit() {
    console.log(this.userRegistrationForm.value);

    this.userRegistrationForm.reset();
  }

}
