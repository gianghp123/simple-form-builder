import React from "react";
import { FormComponent, ValidationType } from "../../../schema/enums";
import {
  DynamicTableField,
  FormField,
  GroupField,
} from "../../../schema/field-types";
import { getFormComponentLabel } from "../../../schema/form-utils";
import { usePropertiesHandlers } from "../../hooks/usePropertiesHandlers";
import { usePropertiesPanelState } from "../../hooks/usePropertiesPanelState";
import { BasicSettingsSection } from "./BasicSettingsSection";
import { DynamicTableColumnsEditor } from "./DynamicTableColumnsEditor";
import { GroupConditionalSection } from "./GroupConditionalSection";
import { OptionsEditor } from "./OptionsEditor";
import { ValidationRulesEditor } from "./ValidationRulesEditor";
import "./styles/PropertiesPanel.css";

interface PropertiesPanelProps {
  field: FormField | null;
  selectedChildId?: string | null;
  onSelectChild?: (id: string | null) => void;
  selectedChildField?: FormField | null;
  allFields: FormField[];
  onUpdateField: (field: FormField) => void;
  onUpdateChildField?: (childField: FormField) => void;
}

export const PropertiesPanel: React.FC<PropertiesPanelProps> = ({
  field,
  selectedChildId,
  onSelectChild,
  selectedChildField,
  allFields,
  onUpdateField,
  onUpdateChildField,
}) => {
  const {
    isChildMode,
    currentField,
    formData,
    hasOptions,
    isGroup,
    isDynamicTable,
    isFile,
    hasPlaceholder,
  } = usePropertiesPanelState({ field, selectedChildId, selectedChildField });

  const {
    handleChange,
    updateDynamicTableColumn,
    updateDynamicTableValidation,
    deleteDynamicTableColumn,
    addDynamicTableColumn,
  } = usePropertiesHandlers({
    currentField,
    isChildMode,
    formData,
    onUpdateField,
    onUpdateChildField,
  });

  if (!field && !isChildMode) {
    return (
      <div className="pp-empty-card">
        Select a field to edit
      </div>
    );
  }

  if (!currentField) return null;

  return (
    <div className="properties-panel-card" style={{ maxHeight: 'calc(100vh - 112px)', overflowY: 'auto' }}>
      <div className="properties-panel-header">
        {isChildMode && (
          <span
            className="pp-back-icon"
            onClick={() => onSelectChild?.(null)}
          >
            ←
          </span>
        )}
        <span className="properties-panel-title">
          {isChildMode ? "Child Field Properties" : "Field Properties"}
        </span>
      </div>
      
      <div className="properties-panel-body">
        {isChildMode && (
          <div className="pp-alert">
            <span>
              <strong>{field?.label}</strong> → <em>{currentField.label}</em>
            </span>
          </div>
        )}

        {/* Basic Settings */}
        <div className="pp-divider">Basic Settings</div>
        <BasicSettingsSection
          currentField={currentField}
          formData={formData}
          isGroup={isGroup}
          isFile={isFile}
          hasPlaceholder={hasPlaceholder}
          onChange={handleChange}
        />

        {/* Component Type */}
        <div className="mb-4">
          <div className="pp-divider">Field Component Type</div>
          <span className="pp-tag font-mono text-sm">
            {getFormComponentLabel(currentField.component).toUpperCase()}
          </span>
        </div>

        {/* Options */}
        {hasOptions && (
          <>
            <div className="pp-divider">Options</div>
            <OptionsEditor
              options={formData.options}
              onChange={(opts) => handleChange("options", opts)}
            />
          </>
        )}

        {/* Conditional Display for Groups */}
        {isGroup && !isChildMode && (
          <>
            <div className="pp-divider">Display Condition</div>
            <GroupConditionalSection
              allFields={allFields}
              currentFieldId={currentField.id}
              formData={formData}
              onChange={handleChange}
            />
          </>
        )}

        {/* Validation Rules */}
        {!isGroup && !isDynamicTable && (
          <div className="mb-4">
            <div className="pp-divider">Validation Rules</div>
            <ValidationRulesEditor
              field={currentField}
              onUpdateField={isChildMode ? onUpdateChildField! : onUpdateField}
            />
          </div>
        )}

        {isDynamicTable && (
          <>
            <div className="pp-divider">Table Columns</div>
            <DynamicTableColumnsEditor
              tableField={currentField as DynamicTableField}
              updateDynamicTableColumn={updateDynamicTableColumn}
              updateDynamicTableValidation={updateDynamicTableValidation}
              deleteDynamicTableColumn={deleteDynamicTableColumn}
              addDynamicTableColumn={addDynamicTableColumn}
            />
          </>
        )}

        {!isChildMode && field?.component === FormComponent.GROUP && (
          <div className="flex flex-col gap-2">
            <div className="pp-divider">Child Fields</div>
            {field.fields && field.fields.length > 0 ? (
              (field as GroupField).fields.map((child) => (
                <div
                  key={child.id}
                  className="pp-child-card"
                  onClick={() => onSelectChild?.(child.id)}
                >
                  <div className="pp-child-header">
                    {child.validation?.some(
                      (r) => r.type === ValidationType.REQUIRED
                    ) && <span className="pp-tag-error">*</span>}
                    <span>{child.label}</span>
                  </div>
                  <div className="pp-child-meta">
                    {child.component} {child.fieldName}
                  </div>
                </div>
              ))
            ) : (
              <span style={{ color: '#00000073' }}>
                No child fields yet
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
