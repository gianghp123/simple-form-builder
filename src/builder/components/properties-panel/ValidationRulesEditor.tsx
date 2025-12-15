import React, { useEffect, useMemo, useState } from "react";
import { ValidationType } from "../../../schema/enums";
import { FormField } from "../../../schema/field-types";
import {
  getAvailableValidationOptions,
  getValidationTypeLabel,
} from "../../../schema/form-utils";
import { ValidationRule } from "../../../schema/validation-types";
import "./styles/ValidationRulesEditor.css";

interface ValidationRulesEditorProps {
  field: FormField;
  onUpdateField: (field: FormField) => void;
}

export const ValidationRulesEditor: React.FC<ValidationRulesEditorProps> = ({
  field,
  onUpdateField,
}) => {
  const [rules, setRules] = useState<ValidationRule[]>([]);

  useEffect(() => {
    setRules((field as any).validation || []);
  }, [field]);

  const addRule = (type: string) => {
    if (!type) return;
    const newRule: ValidationRule = {
      type: type as ValidationType,
      message: "",
    };
    const updatedRules = [...rules, newRule];
    setRules(updatedRules);
    onUpdateField({ ...field, validation: updatedRules } as any);
  };

  const removeRule = (index: number) => {
    const updatedRules = rules.filter((_, i) => i !== index);
    setRules(updatedRules);
    onUpdateField({ ...field, validation: updatedRules } as any);
  };

  const updateRule = (index: number, updates: Partial<ValidationRule>) => {
    const updatedRules = rules.map((rule, i) =>
      i === index ? ({ ...rule, ...updates } as ValidationRule) : rule
    );
    setRules(updatedRules);
    onUpdateField({ ...field, validation: updatedRules } as any);
  };

  const filteredOptions = useMemo(
    () =>
      getAvailableValidationOptions(field.component).filter(
        (o) => !rules.some((r) => r.type === o.value)
      ),
    [rules, field.component]
  );

  return (
    <div>
      {rules.map((rule, index) => (
        <div key={index} className="validation-rule-card">
          <div className="validation-header">
            <div>
              <label className="validation-label">Validation Type</label>
              <div className="validation-value">
                {getValidationTypeLabel(rule.type)}
              </div>
            </div>
            <button
              className="validation-remove-btn"
              onClick={() => removeRule(index)}
              disabled={rule.required}
            >
              ×
            </button>
          </div>

          {[
            ValidationType.MIN_LENGTH,
            ValidationType.MAX_LENGTH,
            ValidationType.MIN,
            ValidationType.MAX,
          ].includes(rule.type) && (
            <div className="validation-field">
              <label className="validation-label">Value</label>
              <input
                type="number"
                className="validation-input"
                value={(rule as any).value || ""}
                onChange={(e) => updateRule(index, { value: Number(e.target.value) || 0 })}
                placeholder="Enter value"
                min={1}
                disabled={rule.required}
              />
            </div>
          )}

          {rule.type === ValidationType.REGEX && (
            <div className="validation-field">
              <label className="validation-label">Regex Pattern</label>
              <input
                type="text"
                className="validation-input"
                value={(rule as any).value || ""}
                onChange={(e) => updateRule(index, { value: e.target.value })}
                placeholder="Enter regex pattern"
                disabled={rule.required}
              />
            </div>
          )}

          <div className="validation-field">
            <label className="validation-label">Error Message</label>
            <input
              type="text"
              className="validation-input"
              value={rule.message || ""}
              onChange={(e) => updateRule(index, { message: e.target.value })}
              placeholder="Enter custom error message"
              disabled={rule.required}
            />
          </div>
        </div>
      ))}

      <select
        className="validation-select"
        disabled={!filteredOptions || filteredOptions.length === 0}
        value=""
        onChange={(e) => {
          addRule(e.target.value);
        }}
      >
        <option value="" disabled>Add Validation Rule</option>
        {filteredOptions.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
};
