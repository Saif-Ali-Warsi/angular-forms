import { AbstractControl, ValidationErrors } from "@angular/forms";

export function strongPasswordValidator(
    control: AbstractControl
): ValidationErrors | null {

    const password = control.value;

    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/;

    return regex.test(password)
        ? null
        : { weakPassword: true }
}