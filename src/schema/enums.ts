export enum FormCondition {
  EQUAL = "==",
  NOT_EQUAL = "!=",
  GREATER_THAN = ">",
  LESS_THAN = "<",
}

export enum FormComponent {
  TEXT = "text",
  EMAIL = "email",
  TEL = "tel",
  PASSWORD = "password",
  NUMBER = "number",
  TEXTAREA = "textarea",
  RADIO = "radio",
  SELECT = "select",
  CHECK_BOX = "checkBox",
  SWITCH = "switch",
  GROUP = "group",
  DYNAMIC_TABLE = "dynamicTable",
  FILE = "file",
  DATE_PICKER = "datePicker",
}

export enum ValidationType {
  REQUIRED = "required",
  MIN_LENGTH = "minLength",
  MAX_LENGTH = "maxLength",
  MIN = "min",
  MAX = "max",
  EMAIL = "email",
  REGEX = "regex",
  // MAX_SIZE = "maxSize",
}