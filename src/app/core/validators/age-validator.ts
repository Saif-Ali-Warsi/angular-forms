import { AbstractControl, ValidationErrors } from "@angular/forms";

export function ageVerification(
    control: AbstractControl
): ValidationErrors | null {

    const age = Number(control.value);

    if (age < 18) {
        return {
            invalidAge: true
        };
    }


    return null
}