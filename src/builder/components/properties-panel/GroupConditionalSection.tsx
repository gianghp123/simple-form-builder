import React from "react";
import { FormComponent, FormCondition } from "../../../schema/enums";
import { FormField } from "../../../schema/field-types";
import "./styles/GroupConditionalSection.css";

export const GroupConditionalSection: React.FC<{
  allFields: FormField[];
  currentFieldId: string;
  formData: any;
  onChange: (key: string, value: any) => void;
}> = ({ allFields, currentFieldId, formData, onChange }) => {
  return (
    <div className="group-conditional-section">
      <div className="conditional-field">
        <label className="conditional-label">Field</label>
        <select
          className="conditional-select"
          value={formData.conditionalField || ""}
          onChange={(e) => onChange("conditionalField", e.target.value)}
        >
          <option value="">(None)</option>
          {allFields
            .filter(
              (f) =>
                f.id !== currentFieldId && f.component !== FormComponent.GROUP
            )
            .map((f) => (
              <option key={f.id} value={(f as any).fieldName}>
                {f.label}
              </option>
            ))}
        </select>
      </div>
      <div className="conditional-field">
        <label className="conditional-label">Operator</label>
        <select
          className="conditional-select"
          value={formData.conditionalOperator || FormCondition.EQUAL}
          onChange={(e) => onChange("conditionalOperator", e.target.value)}
        >
          <option value={FormCondition.EQUAL}>==</option>
          <option value={FormCondition.NOT_EQUAL}>!=</option>
          <option value={FormCondition.GREATER_THAN}>&gt;</option>
          <option value={FormCondition.LESS_THAN}>&lt;</option>
        </select>
      </div>
      <div className="conditional-field">
        <label className="conditional-label">Value</label>
        <input
          className="conditional-input"
          value={formData.conditionalValue || ""}
          onChange={(e) => onChange("conditionalValue", e.target.value)}
        />
      </div>
    </div>
  );
};
