# Angular Reactive Forms Practice

## Overview

This project demonstrates Angular Reactive Forms by building a User Registration Form with validation, custom validators, dynamic form controls, and form state management.

The objective of this exercise was to understand how Angular handles form creation, validation, user interaction, and dynamic form structures using Reactive Forms.

## Features

* User Registration Form
* Built-in Validators
* Custom Validators
* Password Match Validation
* Dynamic Skills Section using FormArray
* Form State Tracking
* Form Submission Handling

## Concepts Covered

### Reactive Forms

* FormControl
* FormGroup
* FormBuilder

### Built-in Validators

* Validators.required
* Validators.email
* Validators.minLength

### Form APIs

* setValue()
* patchValue()
* reset()

### Form State Management

* valid / invalid
* touched / untouched
* dirty / pristine
* valueChanges
* statusChanges

### Custom Validators

#### Strong Password Validator

Validates password strength by checking:

* Uppercase Letter
* Lowercase Letter
* Number
* Special Character

#### Password Match Validator

Implements cross-field validation to ensure:

```text
Password === Confirm Password
```

using a FormGroup-level validator.

### Dynamic Forms with FormArray

Implemented dynamic skill fields allowing users to:

* Add Skills
* Remove Skills
* Manage Multiple Entries Dynamically

```ts
skills: this.fb.array([
  this.fb.control('')
])
```

## Key Learnings

* Difference between Template Driven Forms and Reactive Forms
* Managing form state using FormControl and FormGroup
* Creating forms efficiently with FormBuilder
* Applying built-in and custom validators
* Understanding control-level and form-level validation
* Using setValue() and patchValue()
* Tracking form changes with valueChanges
* Monitoring validation state with statusChanges
* Creating dynamic form fields using FormArray

## Outcome

Built a reactive user registration form that demonstrates validation, custom validation logic, dynamic form controls, and form state management patterns commonly used in real-world Angular applications.
