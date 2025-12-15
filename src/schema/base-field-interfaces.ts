import { ValidationRule } from "./validation-types";
import { FormCondition } from "./enums";

export interface BaseFormField {
  id: string;
  label: string;
  fieldName: string;
  validation?: ValidationRule[];
}

export interface DisplayCondition {
  field: string;
  operator: FormCondition;
  value: any;
}