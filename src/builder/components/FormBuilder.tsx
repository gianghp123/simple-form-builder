import { FieldPalette } from "./fields-palette/FieldPalette";
import { FormCanvas } from "./form-canvas/FormCanvas";
import { PropertiesPanel } from "./properties-panel/PropertiesPanel";
import { FinalFormPreview } from "../../preview/components/FinalFormPreview";
import { DndContext } from "@dnd-kit/core";
import { FormField } from "../../schema/field-types";
import { useFormBuilder } from "../hooks/useFormBuilder";
import "./FormBuilder.css";

// Removed next-intl translation functionality since this is a React library
export function FormBuilder({ initialFields }: { initialFields: FormField[] }) {
  const {
    // state
    fields,
    setFields,
    selectedFieldId,
    setSelectedFieldId,
    selectedChildId,
    setSelectedChildId,
    // derived
    selectedField,
    selectedChildField,
    // dnd
    handleDragOver,
    handleDragEnd,
    // handlers
    handleAddField,
    handleUpdateField,
    handleDeleteField,
    handleDuplicateField,
    handleExportJSON,
    handleUpdateChildField,
  } = useFormBuilder(initialFields);

  return (
    <DndContext onDragOver={handleDragOver} onDragEnd={handleDragEnd}>
      <div className="form-builder-container">
        {/* Header */}
        <header className="builder-header">
          <div className="header-actions">
            <div title="Preview">
              <FinalFormPreview formFields={fields} />
            </div>

            <button
              type="button"
              className="header-btn primary"
              title="Save"
            >
              💾
            </button>

            <button
              type="button"
              className="header-btn outlined"
              title="Export JSON"
              onClick={handleExportJSON}
            >
              📥
            </button>
          </div>
        </header>
        <div className="builder-content">
          <div className="left-panel">
            <FieldPalette
              onAddField={(type) => handleAddField(type, fields.length)}
            />
          </div>
          <div className="canvas-area">
            <FormCanvas
              fields={fields}
              setFields={setFields}
              selectedFieldId={selectedFieldId}
              selectedChildId={selectedChildId}
              onSelectField={setSelectedFieldId}
              onSelectChild={setSelectedChildId}
              onDeleteField={handleDeleteField}
              onDuplicateField={handleDuplicateField}
              onUpdateGroupField={(id, updated) =>
                setFields((prev) =>
                  prev.map((f) => (f.id === id ? updated : f))
                )
              }
            />
          </div>
          <div className="right-panel">
            <PropertiesPanel
              field={selectedField}
              selectedChildId={selectedChildId}
              onSelectChild={setSelectedChildId}
              selectedChildField={selectedChildField}
              allFields={fields}
              onUpdateField={handleUpdateField}
              onUpdateChildField={handleUpdateChildField}
            />
          </div>
        </div>
      </div>
    </DndContext>
  );
}
