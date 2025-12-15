import React from "react";
import { FormComponent, ValidationType } from "../../../schema/enums";
import { DynamicTableField } from "../../../schema/field-types";
import { getAvailableTableChildOptions } from "../../../schema/form-utils";
import "./styles/DynamicTableColumnsEditor.css";

export const DynamicTableColumnsEditor: React.FC<{
  tableField: DynamicTableField;
  updateDynamicTableColumn: (
    index: number,
    patch: Partial<DynamicTableField["fields"][number]>
  ) => void;
  updateDynamicTableValidation: (
    index: number,
    next: {
      required?: boolean;
      minLength?: number | null;
      maxLength?: number | null;
    }
  ) => void;
  deleteDynamicTableColumn: (index: number) => void;
  addDynamicTableColumn: () => void;
}> = ({
  tableField,
  updateDynamicTableColumn,
  updateDynamicTableValidation,
  deleteDynamicTableColumn,
  addDynamicTableColumn,
}) => {
  return (
    <div className="dynamic-table-editor">
      {(tableField.fields || []).map((col, idx) => {
        const isText = col.component === FormComponent.TEXT;
        const required = !!col.validation?.some(
          (v) => v.type === ValidationType.REQUIRED
        );
        const minLengthRule = col.validation?.find(
          (v) => v.type === ValidationType.MIN_LENGTH
        ) as any;
        const maxLengthRule = col.validation?.find(
          (v) => v.type === ValidationType.MAX_LENGTH
        ) as any;

        return (
          <div key={col.id} className="column-card">
            <div className="column-content">
              <div className="column-main">
                <div className="column-field">
                  <label className="column-label">Label</label>
                  <input
                    className="column-input"
                    value={col.label}
                    onChange={(e) =>
                      updateDynamicTableColumn(idx, {
                        label: e.target.value,
                      } as any)
                    }
                  />
                </div>
                <div className="column-field">
                  <label className="column-label">Field Name</label>
                  <input
                    className="column-input"
                    value={col.fieldName}
                    onChange={(e) =>
                      updateDynamicTableColumn(idx, {
                        fieldName: e.target.value,
                      } as any)
                    }
                  />
                </div>
                <div className="column-field">
                  <label className="column-label">Type</label>
                  <select
                    value={col.component}
                    className="column-select"
                    onChange={(e) => {
                      const nextComponent = e.target.value as FormComponent;
                      const base: any = { component: nextComponent };
                      const rules = required
                        ? [{ type: ValidationType.REQUIRED }]
                        : [];
                      updateDynamicTableColumn(idx, {
                        ...base,
                        validation: rules,
                      } as any);
                    }}
                  >
                    {getAvailableTableChildOptions().map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="column-options">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={required}
                      onChange={(e) =>
                        updateDynamicTableValidation(idx, {
                          required: e.target.checked,
                          minLength: minLengthRule?.value,
                          maxLength: maxLengthRule?.value,
                        })
                      }
                    />
                    Required
                  </label>
                  {isText && (
                    <>
                      <div className="validation-group">
                        <span className="validation-sublabel">Min Length</span>
                        <input
                          type="number"
                          className="column-input"
                          style={{ width: "80px" }}
                          min={0}
                          value={
                            typeof minLengthRule?.value === "number"
                              ? minLengthRule.value
                              : ""
                          }
                          onChange={(e) => {
                            const val = e.target.value ? Number(e.target.value) : null;
                            updateDynamicTableValidation(idx, {
                              required,
                              minLength: typeof val === "number" ? val : null,
                              maxLength: maxLengthRule?.value,
                            });
                          }}
                        />
                      </div>
                      <div className="validation-group">
                        <span className="validation-sublabel">Max Length</span>
                        <input
                          type="number"
                          className="column-input"
                          style={{ width: "80px" }}
                          min={0}
                          value={
                            typeof maxLengthRule?.value === "number"
                              ? maxLengthRule.value
                              : ""
                          }
                          onChange={(e) => {
                            const val = e.target.value ? Number(e.target.value) : null;
                            updateDynamicTableValidation(idx, {
                              required,
                              minLength: minLengthRule?.value,
                              maxLength: typeof val === "number" ? val : null,
                            });
                          }}
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
              <div>
                <button
                  className="column-delete-btn"
                  onClick={() => deleteDynamicTableColumn(idx)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        );
      })}

      <button
        type="button"
        className="column-add-btn"
        onClick={() => addDynamicTableColumn()}
      >
        + Add Column
      </button>
    </div>
  );
};
