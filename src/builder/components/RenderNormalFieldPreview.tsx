import { useMemo } from "react";
import { FormComponent } from "../../schema/enums";
import {
  DynamicTableField,
  NormalFormField,
} from "../../schema/field-types";
import "./RenderNormalFieldPreview.css";

const DynamicTablePreview: React.FC<{ field: DynamicTableField }> = ({
  field,
}) => {
  const columns = useMemo(
    () =>
      field.fields?.map((col) => ({
        title: col.label,
        key: col.id,
      })) || [],
    [field.fields]
  );

  const sampleData = useMemo(
    () => [
      {
        key: "1",
        ...field.fields?.reduce((acc, col) => {
          acc[col.id] = "";
          return acc;
        }, {} as Record<string, string>),
      },
    ],
    [field.fields]
  );

  return (
    <div>
      <table className="preview-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.title}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sampleData.map((row) => (
            <tr key={row.key}>
              {columns.map((col) => (
                <td key={col.key}></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <button type="button" className="preview-btn-dashed" disabled>
        + Add Row
      </button>
    </div>
  );
};

export const renderNormalFieldPreview = (
  field: NormalFormField | DynamicTableField
) => {
  switch (field.component) {
    case FormComponent.TEXT:
    case FormComponent.EMAIL:
    case FormComponent.TEL:
      return (
        <input
          type={field.component === FormComponent.TEL ? "tel" : "text"}
          className="preview-input"
          placeholder={(field as any).placeholder}
          disabled
        />
      );

    case FormComponent.PASSWORD:
      return (
        <input
          type="password"
          className="preview-input"
          placeholder={(field as any).placeholder}
          disabled
        />
      );

    case FormComponent.NUMBER:
      return (
        <input
          type="number"
          className="preview-input"
          placeholder={(field as any).placeholder}
          disabled
        />
      );

    case FormComponent.TEXTAREA:
      return (
        <textarea
          className="preview-textarea"
          placeholder={(field as any).placeholder}
          rows={4}
          disabled
        />
      );

    case FormComponent.DATE_PICKER:
      return <input type="date" className="preview-input" disabled />;

    case FormComponent.RADIO:
      return (
        <div className="preview-radio-group">
          {(field as any).options?.map((opt: any, idx: number) => (
            <label key={opt.id || idx} className="preview-radio-label">
              <input
                type="radio"
                name={field.id}
                className="preview-radio-input"
                value={opt.value}
                checked={idx === 0}
                disabled
              />
              {opt.label}
            </label>
          ))}
        </div>
      );

    case FormComponent.CHECK_BOX:
      return (
        <div className="preview-checkbox-group">
          {(field as any).options?.map((opt: any, idx: number) => (
            <label
              key={opt.id || `checkbox-${idx}`}
              className="preview-checkbox-label"
            >
              <input
                type="checkbox"
                className="preview-checkbox-input"
                value={opt.value}
                disabled
              />
              {opt.label}
            </label>
          ))}
        </div>
      );

    case FormComponent.SELECT:
      return (
        <select className="preview-select" disabled>
          <option value="">
            {(field as any).placeholder || "Select an option"}
          </option>
          {(field as any).options?.map((opt: any) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      );

    case FormComponent.SWITCH:
      return <div className="preview-switch" />;

    case FormComponent.FILE:
      return (
        <div className="preview-file-upload">
          <button type="button" className="preview-upload-btn" disabled>
            📁 Upload
          </button>
        </div>
      );

    case FormComponent.DYNAMIC_TABLE:
      return <DynamicTablePreview field={field as DynamicTableField} />;

    default:
      return (
        <input
          type="text"
          className="preview-input"
          placeholder={(field as any).placeholder}
          disabled
        />
      );
  }
};
