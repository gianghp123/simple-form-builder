"use client";
import { useDropContext } from "../../context/drop-context";
import { maxFileSize } from "../../schema/definitions";
import {
  FormComponent,
  ValidationType,
} from "../../schema/enums";
import {
  CheckBoxField,
  FileField,
  FormField,
  GroupField,
  RadioField,
  SelectField,
} from "../../schema/field-types";
import { useMemo, useState } from "react";

export function useFormBuilder(initialFields: FormField[]) {
  const [fields, setFields] = useState<FormField[]>(initialFields);
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);
  const [selectedChildId, setSelectedChildId] = useState<string | null>(null);
  const { dropIndex, setDropIndex } = useDropContext();

  const selectedField = fields.find((f) => f.id === selectedFieldId) || null;

  const selectedChildField = useMemo(() => {
    if (!selectedFieldId || !selectedChildId) return null;
    const parent = fields.find((f) => f.id === selectedFieldId) as
      | GroupField
      | undefined;
    return parent?.fields?.find((f) => f.id === selectedChildId) || null;
  }, [fields, selectedFieldId, selectedChildId]);

  const handleAddField = (fieldType: FormComponent, index: number) => {
    let newField: FormField;

    // Map field types to English labels
    const getLabelForType = (type: FormComponent): string => {
      switch (type) {
        case FormComponent.TEXT:
          return "Text";
        case FormComponent.TEXTAREA:
          return "Textarea";
        case FormComponent.EMAIL:
          return "Email";
        case FormComponent.TEL:
          return "Phone";
        case FormComponent.NUMBER:
          return "Number";
        case FormComponent.PASSWORD:
          return "Password";
        case FormComponent.CHECK_BOX:
          return "Checkbox";
        case FormComponent.RADIO:
          return "Radio";
        case FormComponent.SELECT:
          return "Select";
        case FormComponent.FILE:
          return "File";
        case FormComponent.GROUP:
          return "Group";
        default:
          return type;
      }
    };

    const baseProps = {
      id: `field_${Date.now()}`,
      label: getLabelForType(fieldType),
      fieldName: `field_${Date.now()}`,
      placeholder: "",
      validation: [],
    };

    switch (fieldType) {
      case FormComponent.FILE:
        newField = {
          ...baseProps,
          component: FormComponent.FILE,
          maxSize: maxFileSize,
          acceptMultiple: false,
        } as FileField;
        break;
      case FormComponent.RADIO:
      case FormComponent.CHECK_BOX:
      case FormComponent.SELECT:
        newField = {
          ...baseProps,
          component: fieldType,
          options: [{ id: "option_1", label: "Option 1", value: "option1" }],
        } as SelectField | RadioField | CheckBoxField;
        break;
      case FormComponent.GROUP:
        newField = {
          ...baseProps,
          component: fieldType,
          fields: [],
          // displayCondition: {
          //   field: "",
          //   operator: "==",
          //   value: "",
          // },
        } as GroupField;
        break;
      case FormComponent.TEL:
        newField = {
          ...baseProps,
          component: fieldType,
          validation: [
            {
              type: ValidationType.REGEX,
              message: "Please enter a valid phone number",
              value: "^[0-9]{10}$",
              required: true,
            },
          ],
        } as FormField;
        break;

      case FormComponent.EMAIL:
        newField = {
          ...baseProps,
          component: fieldType,
          validation: [
            {
              type: ValidationType.EMAIL,
              message: "Please enter a valid email address",
              required: true,
            },
          ],
        } as FormField;
        break;
      default:
        newField = { ...baseProps, component: fieldType } as FormField;
        break;
    }

    setFields((prev) => [
      ...prev.slice(0, index),
      newField,
      ...prev.slice(index),
    ]);
    setSelectedFieldId(newField.id);
  };

  const handleDragOver = (event: any) => {
    const { source, target, canceled } = event.operation;

    if (canceled || source.type === "sortable") return;

    if (!target || !target.type) {
      setDropIndex(null);
      return;
    }

    if (
      source?.type === "item" &&
      target?.accept.includes("item") &&
      event.operation?.target?.sortable?.index !== null
    ) {
      const index = event.operation.target.sortable.index;
      setDropIndex(index);
    }
  };

  const handleDragEnd = (event: any) => {
    const { canceled, source, target } = event.operation;

    if (canceled || !target?.sortable) {
      setDropIndex(null);
      return;
    }

    if (source?.type === "sortable") {
      const newIndex = event.operation.target.sortable.index;

      setFields((prev) => {
        const oldIndex = prev.findIndex((f) => f.id === source.sortable.id);

        const updated = [...prev];
        const [item] = updated.splice(oldIndex, 1);
        updated.splice(newIndex, 0, item);

        return updated;
      });
    }

    if (source?.type === "item" && dropIndex != null) {
      handleAddField(source.data.type as FormComponent, dropIndex);
    }

    setDropIndex(null);
  };

  const handleUpdateField = (updatedField: FormField) => {
    setFields(fields.map((f) => (f.id === updatedField.id ? updatedField : f)));
  };

  const handleDeleteField = (fieldId: string) => {
    setFields(fields.filter((f) => f.id !== fieldId));
    if (selectedFieldId === fieldId) setSelectedFieldId(null);
  };

  const handleDuplicateField = (fieldId: string, index: number) => {
    const fieldToDuplicate = fields.find((f) => f.id === fieldId);
    if (fieldToDuplicate) {
      const newField = {
        ...fieldToDuplicate,
        id: `field_${Date.now()}`,
        fieldName: `${(fieldToDuplicate as any).fieldName || "field"}_copy`,
      };
      setFields([...fields.slice(0, index), newField, ...fields.slice(index)]);
    }
  };

  const handleExportJSON = () => {
    const json = JSON.stringify({ vi: fields }, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "form-templates.json";
    a.click();
  };

  const handleUpdateChildField = (updatedChild: FormField) => {
    if (!selectedFieldId) return;
    setFields((prev) =>
      prev.map((f) => {
        if (f.id === selectedFieldId && f.component === FormComponent.GROUP) {
          return {
            ...f,
            fields: (f as GroupField).fields.map((cf) =>
              cf.id === updatedChild.id ? updatedChild : cf
            ),
          } as GroupField;
        }
        return f;
      })
    );
  };

  return {
    // state
    fields,
    setFields,
    selectedFieldId,
    setSelectedFieldId,
    selectedChildId,
    setSelectedChildId,
    // derived
    selectedField,
    selectedChildField,
    // dnd
    handleDragOver,
    handleDragEnd,
    // handlers
    handleAddField,
    handleUpdateField,
    handleDeleteField,
    handleDuplicateField,
    handleExportJSON,
    handleUpdateChildField,
  } as const;
}
