import { useDropContext } from "../../../context/drop-context";
import { useSortable } from "@dnd-kit/react/sortable";
import React, { useCallback } from "react";
import { FormComponent, ValidationType } from "../../../schema/enums";
import {
  DynamicTableField,
  FormField,
  GroupField,
  NormalFormComponents,
  NormalFormField,
} from "../../../schema/field-types";
import { renderNormalFieldPreview } from "../RenderNormalFieldPreview";
import { ActionButtons } from "./ActionButtons";
import { GroupSubFormCanvas } from "./GroupSubFormCanvas";
import "./FieldCard.css";

export function isNormalFormField(field: any): field is NormalFormField {
  return "id" in field && "label" in field && "fieldName" in field;
}

export function isRequiredNormalField(field: FormField): boolean {
  if (!isNormalFormField(field)) {
    return false;
  }
  return (
    field.validation?.some((rule) => rule.type === ValidationType.REQUIRED) ??
    false
  );
}

function isNormalOrDynamic(
  field: FormField
): field is NormalFormField | DynamicTableField {
  return field.component !== FormComponent.GROUP;
}

interface FieldCardProps {
  index: number;
  field: FormField;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string, index: number) => void;
  selectedChildId?: string | null;
  onSelectChild?: (id: string) => void;
  onUpdateGroupField?: (updatedGroup: GroupField) => void;
}

export const FieldCard: React.FC<FieldCardProps> = ({
  index,
  field,
  isSelected,
  onSelect,
  onDelete,
  onDuplicate,
  selectedChildId,
  onSelectChild,
  onUpdateGroupField,
}) => {
  const { ref } = useSortable({
    id: field.id,
    type: "sortable",
    index,
    accept: ["sortable", "item"],
  });

  const { dropIndex } = useDropContext();

  const groupField =
    field.component === FormComponent.GROUP ? (field as GroupField) : null;

  const handleAddChildField = useCallback(
    (type: NormalFormComponents) => {
      if (!groupField) return;

      const newChild: NormalFormField =
        type === FormComponent.RADIO ||
        type === FormComponent.CHECK_BOX ||
        type === FormComponent.SELECT
          ? {
              id: `child_${Date.now()}`,
              component: type,
              label: type.toUpperCase(),
              fieldName: `child_${Date.now()}`,
              placeholder: "",
              options: [
                { id: "option_1", label: "Option 1", value: "option1" },
              ],
            }
          : {
              id: `child_${Date.now()}`,
              component: type,
              label: type.toUpperCase(),
              fieldName: `child_${Date.now()}`,
              placeholder: "",
            };

      onUpdateGroupField?.({
        ...groupField,
        fields: [...(groupField.fields || []), newChild],
      });
    },
    [groupField, onUpdateGroupField]
  );

  const handleDeleteChild = useCallback(
    (childId: string) => {
      if (!groupField) return;
      onUpdateGroupField?.({
        ...groupField,
        fields: groupField.fields.filter((f) => f.id !== childId),
      });
    },
    [groupField, onUpdateGroupField]
  );

  const handleDuplicateChild = useCallback(
    (childId: string) => {
      if (!groupField) return;
      const childToDuplicate = groupField.fields.find((f) => f.id === childId);
      if (childToDuplicate) {
        onUpdateGroupField?.({
          ...groupField,
          fields: [
            ...groupField.fields,
            {
              ...childToDuplicate,
              id: `child_${Date.now()}`,
              fieldName: `${childToDuplicate.fieldName}_copy`,
            },
          ],
        });
      }
    },
    [groupField, onUpdateGroupField]
  );

  const renderFieldPreview = () => {
    if (field.component === FormComponent.GROUP && groupField) {
      return (
        <div className="group-card">
          <div className="group-card-title">
            <span>{field.label}</span>
            {groupField.displayCondition && (
              <span className="display-condition-tag">
                Show when: {groupField.displayCondition.field}{" "}
                {groupField.displayCondition.operator}{" "}
                {groupField.displayCondition.value}
              </span>
            )}
          </div>
          <div className="group-card-body">
            <GroupSubFormCanvas
              groupField={groupField}
              selectedChildId={selectedChildId || null}
              onSelectChild={onSelectChild || (() => {})}
              onAddChildField={handleAddChildField}
              onDeleteChild={handleDeleteChild}
              onDuplicateChild={handleDuplicateChild}
            />
          </div>
        </div>
      );
    }
    if (isNormalOrDynamic(field)) {
      return <div>{renderNormalFieldPreview(field)}</div>;
    }

    return null;
  };

  return (
    <div ref={ref} className="field-card-container">
      <div
        className="field-drop-indicator"
        style={{
          opacity: dropIndex === index ? 1 : 0,
        }}
      />
      
      <div
        className={`field-card ${isSelected ? "selected" : ""}`}
        onClick={() => onSelect(field.id)}
      >
        <div className="drag-handle">⋮⋮</div>

        <div className="field-card-content">
          <div className="field-card-header">
            {isRequiredNormalField(field) && (
              <span className="required-asterisk">*</span>
            )}
            <span>{field.label}</span>
          </div>

          {renderFieldPreview()}
        </div>

        <ActionButtons
          onDuplicate={onDuplicate}
          onDelete={onDelete}
          field={field}
          index={index}
        />
      </div>
    </div>
  );
};
