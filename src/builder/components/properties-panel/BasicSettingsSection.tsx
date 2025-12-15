import React from "react";
import { FormField } from "../../../schema/field-types";
import "./styles/BasicSettingsSection.css";

export const BasicSettingsSection: React.FC<{
  currentField: FormField;
  formData: any;
  isGroup: boolean;
  isFile: boolean;
  hasPlaceholder: boolean;
  onChange: (key: string, value: any) => void;
}> = ({
  currentField,
  formData,
  isGroup,
  isFile,
  hasPlaceholder,
  onChange,
}) => {
  return (
    <div className="basic-settings-section">
      <div className="form-item">
        <label>Field ID</label>
        <input className="form-input" value={currentField.id} disabled />
      </div>
      <div className="form-item">
        <label>Label</label>
        <input
          className="form-input"
          value={formData.label || ""}
          onChange={(e) => onChange("label", e.target.value)}
        />
      </div>
      {!isGroup && (
        <div className="form-item">
          <label>Field Name</label>
          <input
            className="form-input"
            value={formData.fieldName || ""}
            onChange={(e) => onChange("fieldName", e.target.value)}
          />
        </div>
      )}
      {hasPlaceholder && (
        <div className="form-item">
          <label>Placeholder</label>
          <input
            className="form-input"
            value={formData.placeholder || ""}
            onChange={(e) => onChange("placeholder", e.target.value)}
          />
        </div>
      )}
      {isFile && (
        <>
          <div className="form-item">
            <label>Max Size</label>
            <input
              type="number"
              className="form-input"
              min={1}
              max={100}
              value={formData.maxSize}
              disabled
            />
          </div>
          <div className="form-item">
            <label className="form-switch-label">
              <span style={{ marginRight: 8 }}>Accept Multiple</span>
              <input
                type="checkbox"
                className="form-switch"
                checked={formData.acceptMultiple}
                onChange={(e) => onChange("acceptMultiple", e.target.checked)}
              />
            </label>
          </div>
        </>
      )}
    </div>
  );
};
