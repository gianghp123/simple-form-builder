import React from "react";
import "./styles/OptionsEditor.css";

export const OptionsEditor: React.FC<{
  options: Array<{ id?: string; label?: string; value?: string }>;
  onChange: (
    options: Array<{ id?: string; label?: string; value?: string }>
  ) => void;
}> = ({ options = [], onChange }) => {
  return (
    <div className="options-editor">
      {options?.map((opt: any, idx: number) => (
        <div
          key={opt.id || `form_option_${idx}`}
          className="option-row"
        >
          <input
            className="option-input"
            value={opt.label || ""}
            onChange={(e) => {
              const newOptions = [...options];
              newOptions[idx] = { ...opt, label: e.target.value };
              onChange(newOptions);
            }}
            placeholder="Option label"
          />
          <input
            className="option-input"
            value={opt.value || ""}
            onChange={(e) => {
              const newOptions = [...options];
              newOptions[idx] = { ...opt, value: e.target.value };
              onChange(newOptions);
            }}
            placeholder="Value"
          />
          <button
            className="option-remove-btn"
            onClick={() => {
              const newOptions = options.filter(
                (_: any, i: number) => i !== idx
              );
              onChange(newOptions);
            }}
            title="Remove option"
          >
            ×
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => {
          const newOptions = [
            ...(options || []),
            { id: "option_" + Date.now(), label: "", value: "" },
          ];
          onChange(newOptions);
        }}
        className="option-add-btn"
      >
        + Add Option
      </button>
    </div>
  );
};
