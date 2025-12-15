import { useDroppable } from "@dnd-kit/react";
import React from "react";
import { FormField, GroupField } from "../../../schema/field-types";
import { FieldCard } from "./FieldCard";
import "./FormCanvas.css";

interface FormCanvasProps {
  fields: FormField[];
  selectedFieldId: string | null;
  selectedChildId: string | null;
  onSelectField: (id: string) => void;
  onSelectChild: (id: string) => void;
  onDeleteField: (id: string) => void;
  onDuplicateField: (id: string, index: number) => void;
  onUpdateGroupField?: (fieldId: string, updatedGroup: FormField) => void;
  setFields: (fields: FormField[]) => void;
}

export const FormCanvas: React.FC<FormCanvasProps> = ({
  fields,
  selectedFieldId,
  selectedChildId,
  onSelectField,
  onSelectChild,
  onDeleteField,
  onDuplicateField,
  onUpdateGroupField,
}) => {
  const { ref } = useDroppable({
    id: "form-canvas",
    type: "column",
    accept: ["sortable"],
  });
  return (
    <div className="form-canvas-card" ref={ref}>
      <div className="form-canvas-header">Your Form</div>
      <div className="form-canvas-body">
        {fields.length === 0 ? (
          <div className="form-canvas-empty">
            <div className="empty-icon">📭</div>
            <p className="empty-text">No fields yet</p>
          </div>
        ) : (
          <div className="canvas-fields">
            {fields.map((field, index) => (
              <FieldCard
                index={index}
                key={`${field.id}`}
                field={field}
                isSelected={field.id === selectedFieldId}
                onSelect={onSelectField}
                onDelete={onDeleteField}
                onDuplicate={onDuplicateField}
                selectedChildId={selectedChildId}
                onSelectChild={onSelectChild}
                onUpdateGroupField={(updatedGroup: GroupField) =>
                  onUpdateGroupField?.(field.id, updatedGroup)
                }
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
