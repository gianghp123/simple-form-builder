import { ValidationRule } from "./validation-types";

export interface Rule {
  required?: boolean;
  message?: string;
  min?: number;
  max?: number;
  type?: string;
  pattern?: RegExp;
}
import { FormComponent, ValidationType } from "./enums";

export function parseCondition(condition: any, currentValue: any) {
  switch (condition.operator) {
    case "==":
      return currentValue === condition.value;
    case "!=":
      return currentValue !== condition.value;
    case ">":
      return currentValue > condition.value;
    case "<":
      return currentValue < condition.value;
    default:
      return false;
  }
}

export function mapValidationRules(schemaRules: ValidationRule[] = []): Rule[] {
  const mappedRules = schemaRules.map((rule: ValidationRule): Rule | null => {
    const antRule: Rule = {
      message: rule.message,
    };

    switch (rule.type) {
      case ValidationType.REQUIRED:
        return { ...antRule, required: true };

      case ValidationType.MIN_LENGTH:
        return { ...antRule, min: rule.value, type: "string" };

      case ValidationType.MAX_LENGTH:
        return { ...antRule, max: rule.value, type: "string" };

      case ValidationType.MIN:
        return { ...antRule, min: rule.value, type: "number" };

      case ValidationType.MAX:
        return { ...antRule, max: rule.value, type: "number" };

      case ValidationType.EMAIL:
        return { ...antRule, type: "email" };

      case ValidationType.REGEX:
        return { ...antRule, pattern: new RegExp(rule.value || ""), type: "regexp" };
      default:
        return null;
    }
  });

  return mappedRules.filter((rule): rule is Rule => rule !== null);
}


export const getAvailableValidationOptions = (component: FormComponent) => {
  switch (component) {
    case FormComponent.TEXT:
    case FormComponent.TEXTAREA:
    case FormComponent.EMAIL:
      return [
        { value: ValidationType.REQUIRED, label: "Required (required)" },
        { value: ValidationType.MIN_LENGTH, label: "Min Length (minLength)" },
        { value: ValidationType.MAX_LENGTH, label: "Max Length (maxLength)" },
        { value: ValidationType.EMAIL, label: "Email (email)" },
        { value: ValidationType.REGEX, label: "Regex (regex)" },
      ];
    case FormComponent.TEL:
    case FormComponent.PASSWORD:
      return [
        { value: ValidationType.REQUIRED, label: "Required (required)" },
        { value: ValidationType.MIN_LENGTH, label: "Min Length (minLength)" },
        { value: ValidationType.MAX_LENGTH, label: "Max Length (maxLength)" },
        { value: ValidationType.REGEX, label: "Regex (regex)" },
      ];
    case FormComponent.NUMBER:
      return [
        { value: ValidationType.REQUIRED, label: "Required (required)" },
        { value: ValidationType.MIN, label: "Min (min)" },
        { value: ValidationType.MAX, label: "Max (max)" },
      ];
    case FormComponent.RADIO:
    case FormComponent.CHECK_BOX:
    case FormComponent.SELECT:
    case FormComponent.SWITCH:
    case FormComponent.FILE:
    case FormComponent.DATE_PICKER:
      return [
        { value: ValidationType.REQUIRED, label: "Required (required)" },
      ];
    default:
      return [];
  }
  
}

export const getAvailableTableChildOptions = () => {
  return [
    { value: FormComponent.TEXT, label: "Text Input" },
    { value: FormComponent.TEXTAREA, label: "Textarea" },
    { value: FormComponent.EMAIL, label: "Email" },
    { value: FormComponent.TEL, label: "Phone" },
    { value: FormComponent.PASSWORD, label: "Password" },
    { value: FormComponent.NUMBER, label: "Number" },
    { value: FormComponent.RADIO, label: "Radio Group" },
    { value: FormComponent.CHECK_BOX, label: "Checkbox Group" },
    { value: FormComponent.SELECT, label: "Select" },
    { value: FormComponent.SWITCH, label: "Switch" },
    // { value: FormComponent.FILE, label: "File" },
  ];
}

export const getFormComponentLabel = (component: FormComponent) => {
  switch (component) {
    case FormComponent.TEXT:
      return "Text Input";
    case FormComponent.TEXTAREA:
      return "Textarea";
    case FormComponent.EMAIL:
      return "Email";
    case FormComponent.TEL:
      return "Phone";
    case FormComponent.PASSWORD:
      return "Password";
    case FormComponent.NUMBER:
      return "Number";
    case FormComponent.RADIO:
      return "Radio Group";
    case FormComponent.CHECK_BOX:
      return "Checkbox Group";
    case FormComponent.SELECT:
      return "Select";
    case FormComponent.SWITCH:
      return "Switch";
    case FormComponent.FILE:
      return "File";
    case FormComponent.GROUP:
      return "Field Group";
    case FormComponent.DYNAMIC_TABLE:
      return "Dynamic Table";
    case FormComponent.DATE_PICKER:
      return "Date Picker";
    default:
      return "Unknown";
  }
}

export const getValidationTypeLabel = (type: ValidationType) => {
  switch (type) {
    case ValidationType.REQUIRED:
      return "Required (required)";
    case ValidationType.MIN_LENGTH:
      return "Min Length (minLength)";
    case ValidationType.MAX_LENGTH:
      return "Max Length (maxLength)";
    case ValidationType.MIN:
      return "Min (min)";
    case ValidationType.MAX:
      return "Max (max)";
    case ValidationType.EMAIL:
      return "Email (email)";
    case ValidationType.REGEX:
      return "Regex (regex)";
    default:
      return "Unknown";
  }
}