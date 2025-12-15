import { BaseFormField, DisplayCondition } from "./base-field-interfaces";
import { FormComponent } from "./enums";

export interface TextField extends BaseFormField {
  component:
    | FormComponent.TEXT
    | FormComponent.EMAIL
    | FormComponent.TEL
    | FormComponent.PASSWORD;
  placeholder?: string;
}

export interface NumberField extends BaseFormField {
  component: FormComponent.NUMBER;
  placeholder?: string;
  isCurrency?: boolean;
}

export interface TextareaField extends BaseFormField {
  component: FormComponent.TEXTAREA;
  placeholder?: string;
}

export interface DatePickerField extends BaseFormField {
  component: FormComponent.DATE_PICKER;
}

export interface CheckBoxField extends BaseFormField {
  component: FormComponent.CHECK_BOX;
  options: {
    id: string;
    label: string;
    value: string | number;
  }[];
}

export interface SwitchField extends BaseFormField {
  component: FormComponent.SWITCH;
}

export interface RadioField extends BaseFormField {
  component: FormComponent.RADIO;
  options: {
    id: string;
    label: string;
    value: string | number;
  }[];
}

export interface SelectField extends BaseFormField {
  component: FormComponent.SELECT;
  placeholder?: string;
  options: {
    id: string;
    label: string;
    value: string | number;
  }[];
}

export interface FileField extends BaseFormField {
  component: FormComponent.FILE;
  maxSize?: number;
  acceptMultiple?: boolean;
}

export interface GroupField
  extends Omit<BaseFormField, "fieldName" | "validation"> {
  component: FormComponent.GROUP;
  fields: NormalFormField[]; // A group contains other form fields
  displayCondition?: DisplayCondition;
}


export interface DynamicTableField extends Omit<BaseFormField, "validation"> {
  component: FormComponent.DYNAMIC_TABLE;
  fields: NormalFormField[];
}

export interface FormTemplates {
  vi: FormField[];
}

export type NormalFormField =
  | TextField
  | NumberField
  | TextareaField
  | DatePickerField
  | CheckBoxField
  | SwitchField
  | RadioField
  | SelectField
  | FileField;

// 4. Create the Discriminated Union Type
export type FormField = NormalFormField | GroupField | DynamicTableField;
export type NormalFormComponents = FormComponent.TEXT | FormComponent.NUMBER | FormComponent.TEXTAREA | FormComponent.CHECK_BOX | FormComponent.SWITCH | FormComponent.RADIO | FormComponent.SELECT | FormComponent.FILE | FormComponent.DATE_PICKER;