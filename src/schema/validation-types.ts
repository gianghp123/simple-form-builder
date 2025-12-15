import { ValidationType } from "./enums";

export type ValidationRule =
  | { type: ValidationType.REQUIRED; message?: string, required?: boolean }
  | { type: ValidationType.MIN_LENGTH; value?: number; message?: string, required?: boolean }
  | { type: ValidationType.MAX_LENGTH; value?: number; message?: string, required?: boolean }
  | { type: ValidationType.MIN; value?: number; message?: string, required?: boolean }
  | { type: ValidationType.MAX; value?: number; message?: string, required?: boolean }
  | { type: ValidationType.EMAIL; message?: string, required?: boolean }
  | { type: ValidationType.REGEX; value?: string; message?: string, required?: boolean }
  // | { type: ValidationType.MAX_SIZE; value: number; message?: string }

