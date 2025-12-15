import React, { useEffect } from "react";
import { maxFileSize } from "../../schema/definitions";
import { FormComponent } from "../../schema/enums";
import {
  CheckBoxField,
  DynamicTableField,
  FormField,
  GroupField,
  NormalFormField,
  RadioField,
  SelectField,
} from "../../schema/field-types";
import { parseCondition } from "../../schema/form-utils";
import { useFormContext, useWatch } from "../FormContext";
import "./DynamicFormItem.css";

// Helper to render label
const FormLabel = ({ label, required }: { label: string; required?: boolean }) => (
  <label className="form-label">
    {required && <span style={{ color: "#ff4d4f", marginRight: 4 }}>*</span>}
    {label}
  </label>
);

// Helper to render error
const FormError = ({ error }: { error?: string }) => (
  <div className="form-error-msg">{error}</div>
);

export function DynamicFormItem({ field, parentName }: { field: FormField; parentName?: string }) {
  const { values, handleChange, handleBlur, registerField, errors, touched } = useFormContext();
  const isGroup = field.component === FormComponent.GROUP;
  const groupField = isGroup ? (field as GroupField) : undefined;
  
  // Conditionally watch field for display condition
  const watchFieldName = groupField?.displayCondition?.field;
  const watchedValue = useWatch(watchFieldName);

  // Field Name logic (supports nested like 'parent.child')
  const getFieldName = (f: FormField) => {
    if ('fieldName' in f) {
      return parentName ? `${parentName}.${(f as any).fieldName}` : (f as any).fieldName;
    }
    return field.id;
  };

  const fieldName = getFieldName(field);
  const errorMessage = errors[fieldName];
  const hasError = !!errorMessage && touched[fieldName];

  // Register field validation rules on mount
  useEffect(() => {
    if (!isGroup && 'validation' in field) {
      registerField(fieldName, (field as any).validation);
    }
  }, [registerField, fieldName, isGroup, field]);

  if (isGroup) {
      if (
        groupField &&
        ((groupField.displayCondition &&
          parseCondition(groupField.displayCondition, { [watchFieldName!]: watchedValue })) ||
          !groupField.displayCondition)
      ) {
        return (
          <div className="group-container">
            <div className="group-title">{field.label}</div>
            {groupField.fields.map((childField, index) => (
              <DynamicFormItem
                field={childField}
                key={`${field.id}-${index}`}
                parentName={parentName}
              />
            ))}
          </div>
        );
      }
      return null;
  }

  // Normal Field Rendering
  const renderInput = () => {
    const value = values[fieldName] !== undefined ? values[fieldName] : "";

    switch (field.component) {
      case FormComponent.TEXT:
      case FormComponent.EMAIL:
      case FormComponent.TEL:
      case FormComponent.PASSWORD:
      case FormComponent.NUMBER:
        return (
          <input
            type={field.component === FormComponent.TEL ? "tel" : field.component === FormComponent.NUMBER ? "number" : field.component === FormComponent.PASSWORD ? "password" : "text"}
            className={`form-control ${hasError ? "error" : ""}`}
            placeholder={(field as any).placeholder}
            value={value}
            onChange={(e) => handleChange(fieldName, e.target.value)}
            onBlur={() => handleBlur(fieldName)}
          />
        );
      
      case FormComponent.TEXTAREA:
        return (
          <textarea
             className={`form-control form-textarea ${hasError ? "error" : ""}`}
             placeholder={(field as any).placeholder}
             rows={4}
             value={value}
             onChange={(e) => handleChange(fieldName, e.target.value)}
             onBlur={() => handleBlur(fieldName)}
          />
        );

      case FormComponent.DATE_PICKER:
        // AntD DatePicker value is Moment/Dayjs, standard input date is string 'YYYY-MM-DD'
        // For simplicity, we stick to string.
        return (
           <input
            type="date"
            className={`form-control ${hasError ? "error" : ""}`}
            value={value ? (typeof value === 'object' ? '' : value) : ''}
            onChange={(e) => handleChange(fieldName, e.target.value)}
            onBlur={() => handleBlur(fieldName)}
          />
        );

      case FormComponent.RADIO:
        const radioField = field as RadioField;
        return (
          <div className="form-radio-group">
            {radioField.options?.map((opt, idx) => (
              <label key={`${opt.id}-${idx}`} className="form-radio-label">
                <input
                  type="radio"
                  name={fieldName}
                  value={opt.value}
                  checked={value === opt.value}
                  onChange={() => handleChange(fieldName, opt.value)}
                  onBlur={() => handleBlur(fieldName)}
                />
                {opt.label}
              </label>
            ))}
          </div>
        );

      case FormComponent.SELECT:
        const selectField = field as SelectField;
        return (
          <select
            className={`form-control ${hasError ? "error" : ""}`}
            value={value}
            onChange={(e) => handleChange(fieldName, e.target.value)}
            onBlur={() => handleBlur(fieldName)}
          >
            <option value="">{selectField.placeholder || "Select..."}</option>
            {selectField.options?.map((opt) => (
              <option key={opt.id} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        );

      case FormComponent.CHECK_BOX:
        const checkBoxField = field as CheckBoxField;
        const currentChecked = Array.isArray(value) ? value : [];
        return (
          <div className="form-checkbox-group">
             {checkBoxField.options?.map((opt, idx) => (
               <label key={`${opt.id}-${idx}`} className="form-checkbox-label">
                 <input
                   type="checkbox"
                   value={opt.value}
                   checked={currentChecked.includes(opt.value)}
                   onChange={(e) => {
                     const newValue = e.target.checked
                        ? [...currentChecked, opt.value]
                        : currentChecked.filter((v: any) => v !== opt.value);
                     handleChange(fieldName, newValue);
                   }}
                   onBlur={() => handleBlur(fieldName)}
                 />
                 {opt.label}
               </label>
             ))}
          </div>
        );
      
      case FormComponent.SWITCH:
         return (
            <input
               type="checkbox"
               className="form-switch"
               checked={!!value}
               onChange={(e) => handleChange(fieldName, e.target.checked)}
            />
         );
      
      case FormComponent.FILE:
         const fileMsg = value && value.length > 0 
            ? `${value.length} file(s) selected` 
            : `Max size: ${(field as any).maxSize || maxFileSize}MB`;
         return (
           <div className="file-upload-container">
              <label className="file-upload-label">
                📂 Upload
                <input
                  type="file"
                  style={{ display: 'none' }}
                  multiple={(field as any).acceptMultiple}
                  onChange={(e) => {
                     if (e.target.files && e.target.files.length > 0) {
                        // Normally handle file upload here, simplify by storing file list object or names
                        handleChange(fieldName, Array.from(e.target.files));
                     }
                  }}
                />
              </label>
              <div style={{ marginTop: 8, fontSize: 12, color: '#666' }}>
                 {fileMsg}
              </div>
           </div>
         );

      case FormComponent.DYNAMIC_TABLE:
         // Complex: arrays of objects. 
         // For simplicity, we'll implement a basic add/remove using the values array.
         const tableField = field as DynamicTableField;
         const tableValues = Array.isArray(value) ? value : [];
         
         const addEntry = () => {
             handleChange(fieldName, [...tableValues, {}]);
         };
         
         const removeEntry = (index: number) => {
             const newTableValues = [...tableValues];
             newTableValues.splice(index, 1);
             handleChange(fieldName, newTableValues);
         };

         return (
           <div>
              {tableValues.map((entry: any, index: number) => (
                 <div key={index} className="dynamic-table-entry">
                    <div className="entry-header">
                       <span>Entry #{index + 1}</span>
                       <button type="button" className="remove-entry-btn" onClick={() => removeEntry(index)}>Remove</button>
                    </div>
                    {tableField.fields?.map((child) => (
                       <DynamicFormItem
                          key={child.id}
                          field={child}
                          parentName={`${fieldName}[${index}]`}
                       />
                    ))}
                 </div>
              ))}
              <button type="button" className="add-entry-btn" onClick={addEntry}>
                + Add New Entry
              </button>
           </div>
         );

      default:
        return null;
    }
  };

  const isRequired = 'validation' in field && (field as any).validation?.some((r: any) => r.type === 'required');

  return (
    <div className="form-item">
       <FormLabel label={field.label} required={isRequired} />
       {renderInput()}
       <FormError error={errorMessage} />
    </div>
  );
}
