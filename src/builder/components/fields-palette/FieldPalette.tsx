import { useDraggable } from "@dnd-kit/react";
import React from "react";
import { fieldTypes } from "../../../schema/definitions";
import { FormComponent } from "../../../schema/enums";
import "./FieldPalette.css";

const iconMap: Record<string, React.ReactNode> = {
  FontColorsOutlined: "📝",
  MailOutlined: "✉️",
  PhoneOutlined: "📞",
  LockOutlined: "🔒",
  FontSizeOutlined: "🔢",
  AlignLeftOutlined: "📄",
  EllipsisOutlined: "...",
  CheckSquareOutlined: "☑️",
  DownOutlined: "🔽",
  SwitcherOutlined: "🔘",
  FolderOutlined: "📁",
  TableOutlined: "📊",
  SwapOutlined: "⇄",
  CheckCircleOutlined: "✅",
  FieldBinaryOutlined: "01",
  GroupOutlined: "🗂️",
  FileOutlined: "📎",
  CalendarOutlined: "📅",
};

interface FieldComponentProps {
  type: FormComponent;
  label: string;
  icon: string;
  onAddField: (type: FormComponent) => void;
}

const FieldComponent: React.FC<FieldComponentProps> = ({
  type,
  label,
  icon,
  onAddField,
}) => {
  const IconSymbol = iconMap[icon] || "📄";

  const { ref, isDragging } = useDraggable({
    id: type,
    type: "item",
    data: {
      type: type,
    },
    feedback: "clone",
  });

  return (
    <div
      className="field-component-card"
      onClick={() => onAddField(type)}
      ref={ref}
      data-dragging={isDragging}
    >
      <div className="field-component-content">
        <span className="field-icon">{IconSymbol}</span>
        <span className="field-label">{label}</span>
      </div>
    </div>
  );
};

interface FieldPaletteProps {
  onAddField: (type: FormComponent) => void;
}

export const FieldPalette: React.FC<FieldPaletteProps> = ({ onAddField }) => {
  return (
    <div className="field-palette">
      <h5 className="palette-title">
        Form Components
      </h5>
      <div className="palette-grid">
        {fieldTypes.map((field) => (
          <FieldComponent
            key={field.type}
            type={field.type}
            label={field.label}
            icon={field.icon}
            onAddField={onAddField}
          />
        ))}
      </div>
    </div>
  );
};
