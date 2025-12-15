import { fieldTypes } from "../../../schema/definitions";
import { FormComponent, ValidationType } from "../../../schema/enums";
import {
  GroupField,
  NormalFormComponents,
} from "../../../schema/field-types";
import { renderNormalFieldPreview } from "../RenderNormalFieldPreview";
import { ActionButtons } from "./ActionButtons";
import "./GroupSubFormCanvas.css";

const subFormFieldTypes = fieldTypes.filter(
  (f) => f.type !== FormComponent.GROUP
);

export const GroupSubFormCanvas: React.FC<{
  groupField: GroupField;
  selectedChildId: string | null;
  onSelectChild: (id: string) => void;
  onAddChildField: (type: NormalFormComponents) => void;
  onDeleteChild: (id: string) => void;
  onDuplicateChild: (id: string) => void;
}> = ({
  groupField,
  selectedChildId,
  onSelectChild,
  onAddChildField,
  onDeleteChild,
  onDuplicateChild,
}) => {

  return (
    <div className="group-subform">
      {groupField.fields?.length === 0 ? (
        <div className="subform-empty">
          <div style={{ fontSize: "24px", marginBottom: "8px" }}>📭</div>
          <div style={{ fontSize: "12px", color: "#999" }}>
            No child fields
          </div>
        </div>
      ) : (
        <div className="subform-list">
          {groupField.fields?.map((child, index) => (
            <div
              key={child.id}
              onClick={(e) => {
                e.stopPropagation();
                onSelectChild(child.id);
              }}
              className={`subform-item ${
                selectedChildId === child.id ? "selected" : ""
              }`}
            >
              <div className="subform-item-content">
                <span style={{ cursor: "grab", marginTop: "2px" }}>⋮⋮</span>
                <div style={{ flex: 1 }}>
                  <div className="subform-header">
                    {child.component !== FormComponent.FILE &&
                      child.validation?.some(
                        (r) => r.type === ValidationType.REQUIRED
                      ) && <span style={{ color: "#ff4d4f" }}>*</span>}
                    <span>{child.label}</span>
                  </div>
                  {renderNormalFieldPreview(child)}
                </div>
                <ActionButtons
                  onDuplicate={onDuplicateChild}
                  onDelete={onDeleteChild}
                  field={child}
                  index={index}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="add-child-btn-wrapper">
        <select
          className="add-child-select"
          value=""
          onChange={(e) => {
            if (e.target.value) {
              onAddChildField(e.target.value as NormalFormComponents);
            }
          }}
        >
          <option value="" disabled>
            + Add Child Field
          </option>
          {subFormFieldTypes.map((type) => (
            <option key={type.type} value={type.type}>
              {type.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
