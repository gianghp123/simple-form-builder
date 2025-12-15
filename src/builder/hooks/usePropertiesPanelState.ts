import { useMemo } from "react";
import { FormComponent, FormCondition } from "../../schema/enums";
import { FileField, FormField, GroupField } from "../../schema/field-types";

export function usePropertiesPanelState(params: {
  field: FormField | null;
  selectedChildId?: string | null;
  selectedChildField?: FormField | null;
}) {
  const { field, selectedChildId, selectedChildField } = params;

  const isChildMode = !!selectedChildId && !!selectedChildField;
  const currentField = (
    isChildMode ? selectedChildField : field
  ) as FormField | null;

  const formData = useMemo(() => {
    if (!currentField) return {} as any;

    const groupField = currentField as GroupField;
    const fileField = currentField as FileField;

    const isGroup = currentField.component === FormComponent.GROUP;
    const isFile = currentField.component === FormComponent.FILE;

    return {
      label: currentField.label,
      fieldName: (currentField as any).fieldName || "",
      placeholder: (currentField as any).placeholder || "",
      options: (currentField as any).options || [],

      // Conditional Logic (Group Fields)
      conditionalField: isGroup ? groupField.displayCondition?.field || "" : "",
      conditionalOperator: isGroup
        ? groupField.displayCondition?.operator || FormCondition.EQUAL
        : FormCondition.EQUAL,
      conditionalValue: isGroup ? groupField.displayCondition?.value || "" : "",

      // File Properties
      maxSize: isFile ? fileField.maxSize : undefined,
      acceptMultiple: isFile ? fileField.acceptMultiple : false,
    } as any;
  }, [currentField]);

  const hasOptions =
    !!currentField &&
    [
      FormComponent.RADIO,
      FormComponent.CHECK_BOX,
      FormComponent.SELECT,
    ].includes(currentField.component);
  const isGroup =
    !!currentField && currentField.component === FormComponent.GROUP;
  const isDynamicTable =
    !!currentField && currentField.component === FormComponent.DYNAMIC_TABLE;
  const isFile =
    !!currentField && currentField.component === FormComponent.FILE;
  const hasPlaceholder =
    !!currentField &&
    [
      FormComponent.TEXT,
      FormComponent.EMAIL,
      FormComponent.TEL,
      FormComponent.PASSWORD,
      FormComponent.NUMBER,
      FormComponent.TEXTAREA,
      FormComponent.SELECT,
    ].includes(currentField.component);

  return {
    isChildMode,
    currentField,
    formData,
    hasOptions,
    isGroup,
    isDynamicTable,
    isFile,
    hasPlaceholder,
  } as const;
}
