import {
  FormComponent,
  FormCondition,
  ValidationType,
} from "../../schema/enums";
import {
  DynamicTableField,
  FileField,
  FormField,
  GroupField,
  NormalFormField,
} from "../../schema/field-types";
import { ValidationRule } from "../../schema/validation-types";

export function usePropertiesHandlers(params: {
  currentField: FormField | null;
  isChildMode: boolean;
  formData: any;
  onUpdateField: (field: FormField) => void;
  onUpdateChildField?: (field: FormField) => void;
}) {
  const {
    currentField,
    isChildMode,
    formData,
    onUpdateField,
    onUpdateChildField,
  } = params;

  const emitUpdate = (updatedField: FormField) => {
    if (isChildMode && onUpdateChildField) {
      onUpdateChildField(updatedField as NormalFormField);
    } else {
      onUpdateField(updatedField);
    }
  };

  const handleChange = (key: string, value: any) => {
    if (!currentField) return;

    const newFormData = { ...formData, [key]: value };

    const isGroup = currentField.component === FormComponent.GROUP;
    const isDynamicTable =
      currentField.component === FormComponent.DYNAMIC_TABLE;
    const isFile = currentField.component === FormComponent.FILE;

    let updatedField: FormField;

    if (isGroup) {
      const groupField = currentField as GroupField;
      updatedField = {
        ...groupField,
        label: newFormData.label,
        displayCondition: newFormData.conditionalField
          ? {
              field: newFormData.conditionalField,
              operator: newFormData.conditionalOperator || FormCondition.EQUAL,
              value: newFormData.conditionalValue || "",
            }
          : undefined,
      };
    } else if (isDynamicTable) {
      const tableField = currentField as DynamicTableField;
      updatedField = {
        ...tableField,
        label: newFormData.label,
        fieldName: newFormData.fieldName,
      } as any;
    } else if (isFile) {
      const fileField = currentField as FileField;
      updatedField = {
        ...fileField,
        label: newFormData.label,
        fieldName: newFormData.fieldName,
        acceptMultiple: newFormData.acceptMultiple,
      } as any;
    } else {
      updatedField = {
        ...currentField,
        label: newFormData.label,
        fieldName: newFormData.fieldName,
        placeholder: newFormData.placeholder,
        options: newFormData.options,
      } as any;
    }

    emitUpdate(updatedField);
  };

  // Helper to get the current dynamic table (works for both root and child mode)
  const getCurrentDynamicTable = (): DynamicTableField | null => {
    if (
      !currentField ||
      currentField.component !== FormComponent.DYNAMIC_TABLE
    ) {
      return null;
    }
    return currentField as DynamicTableField;
  };

  // Dynamic table helpers - now work for both root and child mode
  const updateDynamicTableColumn = (
    index: number,
    patch: Partial<DynamicTableField["fields"][number]>
  ) => {
    const table = getCurrentDynamicTable();
    if (!table) return;

    const newCols = table.fields.map((c, i) =>
      i === index ? ({ ...c, ...patch } as any) : c
    );
    const updatedTable = { ...table, fields: newCols };

    emitUpdate(updatedTable);
  };

  const updateDynamicTableValidation = (
    index: number,
    next: {
      required?: boolean;
      minLength?: number | null;
      maxLength?: number | null;
    }
  ) => {
    const table = getCurrentDynamicTable();
    if (!table) return;

    const col = table.fields[index];
    const isText = col.component === FormComponent.TEXT;
    const rules: ValidationRule[] = [];

    if (next.required) rules.push({ type: ValidationType.REQUIRED });
    if (isText) {
      if (typeof next.minLength === "number")
        rules.push({ type: ValidationType.MIN_LENGTH, value: next.minLength });
      if (typeof next.maxLength === "number")
        rules.push({ type: ValidationType.MAX_LENGTH, value: next.maxLength });
    }

    updateDynamicTableColumn(index, { validation: rules } as any);
  };

  const deleteDynamicTableColumn = (index: number) => {
    const table = getCurrentDynamicTable();
    if (!table) return;

    const newCols = table.fields.filter((_, i) => i !== index);
    const updatedTable = { ...table, fields: newCols };

    emitUpdate(updatedTable);
  };

  const addDynamicTableColumn = () => {
    const table = getCurrentDynamicTable();
    if (!table) return;

    const newColId = `col_${Date.now()}`;
    const newCol = {
      id: newColId,
      component: FormComponent.TEXT,
      label: "New Column",
      fieldName: `field_${(table.fields?.length || 0) + 1}`,
      validation: [],
    } as any;

    const updatedTable = {
      ...table,
      fields: [...(table.fields || []), newCol],
    };

    emitUpdate(updatedTable);
  };

  return {
    handleChange,
    updateDynamicTableColumn,
    updateDynamicTableValidation,
    deleteDynamicTableColumn,
    addDynamicTableColumn,
  } as const;
}
