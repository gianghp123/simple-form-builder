"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  FinalFormPreview: () => FinalFormPreview,
  FormBuilder: () => FormBuilder,
  FormComponent: () => FormComponent,
  FormCondition: () => FormCondition,
  FormRender: () => FormRender,
  ValidationType: () => ValidationType,
  fieldTypes: () => fieldTypes,
  getAvailableTableChildOptions: () => getAvailableTableChildOptions,
  getAvailableValidationOptions: () => getAvailableValidationOptions,
  getFormComponentLabel: () => getFormComponentLabel,
  getValidationTypeLabel: () => getValidationTypeLabel,
  mapValidationRules: () => mapValidationRules,
  maxFileSize: () => maxFileSize,
  normalComponentValues: () => normalComponentValues,
  parseCondition: () => parseCondition
});
module.exports = __toCommonJS(index_exports);

// src/schema/enums.ts
var FormCondition = /* @__PURE__ */ ((FormCondition2) => {
  FormCondition2["EQUAL"] = "==";
  FormCondition2["NOT_EQUAL"] = "!=";
  FormCondition2["GREATER_THAN"] = ">";
  FormCondition2["LESS_THAN"] = "<";
  return FormCondition2;
})(FormCondition || {});
var FormComponent = /* @__PURE__ */ ((FormComponent2) => {
  FormComponent2["TEXT"] = "text";
  FormComponent2["EMAIL"] = "email";
  FormComponent2["TEL"] = "tel";
  FormComponent2["PASSWORD"] = "password";
  FormComponent2["NUMBER"] = "number";
  FormComponent2["TEXTAREA"] = "textarea";
  FormComponent2["RADIO"] = "radio";
  FormComponent2["SELECT"] = "select";
  FormComponent2["CHECK_BOX"] = "checkBox";
  FormComponent2["SWITCH"] = "switch";
  FormComponent2["GROUP"] = "group";
  FormComponent2["DYNAMIC_TABLE"] = "dynamicTable";
  FormComponent2["FILE"] = "file";
  FormComponent2["DATE_PICKER"] = "datePicker";
  return FormComponent2;
})(FormComponent || {});
var ValidationType = /* @__PURE__ */ ((ValidationType2) => {
  ValidationType2["REQUIRED"] = "required";
  ValidationType2["MIN_LENGTH"] = "minLength";
  ValidationType2["MAX_LENGTH"] = "maxLength";
  ValidationType2["MIN"] = "min";
  ValidationType2["MAX"] = "max";
  ValidationType2["EMAIL"] = "email";
  ValidationType2["REGEX"] = "regex";
  return ValidationType2;
})(ValidationType || {});

// src/schema/definitions.ts
var fieldTypes = [
  {
    type: "text" /* TEXT */,
    label: "Text Input",
    icon: "FontSizeOutlined",
    labelVi: "V\u0103n b\u1EA3n"
  },
  {
    type: "email" /* EMAIL */,
    label: "Email",
    icon: "MailOutlined",
    labelVi: "Email"
  },
  {
    type: "tel" /* TEL */,
    label: "Phone",
    icon: "PhoneOutlined",
    labelVi: "S\u1ED1 \u0111i\u1EC7n tho\u1EA1i"
  },
  {
    type: "password" /* PASSWORD */,
    label: "Password",
    icon: "LockOutlined",
    labelVi: "M\u1EADt kh\u1EA9u"
  },
  {
    type: "number" /* NUMBER */,
    label: "Number",
    icon: "FieldBinaryOutlined",
    labelVi: "S\u1ED1"
  },
  {
    type: "textarea" /* TEXTAREA */,
    label: "Textarea",
    icon: "AlignLeftOutlined",
    labelVi: "V\u0103n b\u1EA3n d\xE0i"
  },
  {
    type: "datePicker" /* DATE_PICKER */,
    label: "Date Picker",
    icon: "CalendarOutlined",
    labelVi: "Ch\u1ECDn ng\xE0y"
  },
  {
    type: "radio" /* RADIO */,
    label: "Radio Group",
    icon: "CheckCircleOutlined",
    labelVi: "N\xFAt radio"
  },
  {
    type: "checkBox" /* CHECK_BOX */,
    label: "Checkbox Group",
    icon: "CheckSquareOutlined",
    labelVi: "H\u1ED9p ki\u1EC3m"
  },
  {
    type: "select" /* SELECT */,
    label: "Select",
    icon: "DownOutlined",
    labelVi: "Danh s\xE1ch"
  },
  {
    type: "switch" /* SWITCH */,
    label: "Switch",
    icon: "SwapOutlined",
    labelVi: "C\xF4ng t\u1EAFc"
  },
  {
    type: "file" /* FILE */,
    label: "File",
    icon: "FileOutlined",
    labelVi: "File"
  },
  {
    type: "group" /* GROUP */,
    label: "Field Group",
    icon: "GroupOutlined",
    labelVi: "Nh\xF3m tr\u01B0\u1EDDng"
  },
  {
    type: "dynamicTable" /* DYNAMIC_TABLE */,
    label: "Dynamic Table",
    icon: "TableOutlined",
    labelVi: "B\u1EA3ng \u0111\u1ED9ng"
  }
];
var normalComponentValues = /* @__PURE__ */ new Set([
  "text" /* TEXT */,
  "number" /* NUMBER */,
  "textarea" /* TEXTAREA */,
  "checkBox" /* CHECK_BOX */,
  "switch" /* SWITCH */,
  "radio" /* RADIO */,
  "select" /* SELECT */,
  "file" /* FILE */,
  "datePicker" /* DATE_PICKER */
]);
var maxFileSize = 50;

// src/schema/form-utils.ts
function parseCondition(condition, currentValue) {
  switch (condition.operator) {
    case "==":
      return currentValue === condition.value;
    case "!=":
      return currentValue !== condition.value;
    case ">":
      return currentValue > condition.value;
    case "<":
      return currentValue < condition.value;
    default:
      return false;
  }
}
function mapValidationRules(schemaRules = []) {
  const mappedRules = schemaRules.map((rule) => {
    const antRule = {
      message: rule.message
    };
    switch (rule.type) {
      case "required" /* REQUIRED */:
        return { ...antRule, required: true };
      case "minLength" /* MIN_LENGTH */:
        return { ...antRule, min: rule.value, type: "string" };
      case "maxLength" /* MAX_LENGTH */:
        return { ...antRule, max: rule.value, type: "string" };
      case "min" /* MIN */:
        return { ...antRule, min: rule.value, type: "number" };
      case "max" /* MAX */:
        return { ...antRule, max: rule.value, type: "number" };
      case "email" /* EMAIL */:
        return { ...antRule, type: "email" };
      case "regex" /* REGEX */:
        return { ...antRule, pattern: new RegExp(rule.value || ""), type: "regexp" };
      default:
        return null;
    }
  });
  return mappedRules.filter((rule) => rule !== null);
}
var getAvailableValidationOptions = (component) => {
  switch (component) {
    case "text" /* TEXT */:
    case "textarea" /* TEXTAREA */:
    case "email" /* EMAIL */:
      return [
        { value: "required" /* REQUIRED */, label: "Required (required)" },
        { value: "minLength" /* MIN_LENGTH */, label: "Min Length (minLength)" },
        { value: "maxLength" /* MAX_LENGTH */, label: "Max Length (maxLength)" },
        { value: "email" /* EMAIL */, label: "Email (email)" },
        { value: "regex" /* REGEX */, label: "Regex (regex)" }
      ];
    case "tel" /* TEL */:
    case "password" /* PASSWORD */:
      return [
        { value: "required" /* REQUIRED */, label: "Required (required)" },
        { value: "minLength" /* MIN_LENGTH */, label: "Min Length (minLength)" },
        { value: "maxLength" /* MAX_LENGTH */, label: "Max Length (maxLength)" },
        { value: "regex" /* REGEX */, label: "Regex (regex)" }
      ];
    case "number" /* NUMBER */:
      return [
        { value: "required" /* REQUIRED */, label: "Required (required)" },
        { value: "min" /* MIN */, label: "Min (min)" },
        { value: "max" /* MAX */, label: "Max (max)" }
      ];
    case "radio" /* RADIO */:
    case "checkBox" /* CHECK_BOX */:
    case "select" /* SELECT */:
    case "switch" /* SWITCH */:
    case "file" /* FILE */:
    case "datePicker" /* DATE_PICKER */:
      return [
        { value: "required" /* REQUIRED */, label: "Required (required)" }
      ];
    default:
      return [];
  }
};
var getAvailableTableChildOptions = () => {
  return [
    { value: "text" /* TEXT */, label: "Text Input" },
    { value: "textarea" /* TEXTAREA */, label: "Textarea" },
    { value: "email" /* EMAIL */, label: "Email" },
    { value: "tel" /* TEL */, label: "Phone" },
    { value: "password" /* PASSWORD */, label: "Password" },
    { value: "number" /* NUMBER */, label: "Number" },
    { value: "radio" /* RADIO */, label: "Radio Group" },
    { value: "checkBox" /* CHECK_BOX */, label: "Checkbox Group" },
    { value: "select" /* SELECT */, label: "Select" },
    { value: "switch" /* SWITCH */, label: "Switch" }
    // { value: FormComponent.FILE, label: "File" },
  ];
};
var getFormComponentLabel = (component) => {
  switch (component) {
    case "text" /* TEXT */:
      return "Text Input";
    case "textarea" /* TEXTAREA */:
      return "Textarea";
    case "email" /* EMAIL */:
      return "Email";
    case "tel" /* TEL */:
      return "Phone";
    case "password" /* PASSWORD */:
      return "Password";
    case "number" /* NUMBER */:
      return "Number";
    case "radio" /* RADIO */:
      return "Radio Group";
    case "checkBox" /* CHECK_BOX */:
      return "Checkbox Group";
    case "select" /* SELECT */:
      return "Select";
    case "switch" /* SWITCH */:
      return "Switch";
    case "file" /* FILE */:
      return "File";
    case "group" /* GROUP */:
      return "Field Group";
    case "dynamicTable" /* DYNAMIC_TABLE */:
      return "Dynamic Table";
    case "datePicker" /* DATE_PICKER */:
      return "Date Picker";
    default:
      return "Unknown";
  }
};
var getValidationTypeLabel = (type) => {
  switch (type) {
    case "required" /* REQUIRED */:
      return "Required (required)";
    case "minLength" /* MIN_LENGTH */:
      return "Min Length (minLength)";
    case "maxLength" /* MAX_LENGTH */:
      return "Max Length (maxLength)";
    case "min" /* MIN */:
      return "Min (min)";
    case "max" /* MAX */:
      return "Max (max)";
    case "email" /* EMAIL */:
      return "Email (email)";
    case "regex" /* REGEX */:
      return "Regex (regex)";
    default:
      return "Unknown";
  }
};

// src/builder/components/fields-palette/FieldPalette.tsx
var import_core = require("@dnd-kit/core");
var import_jsx_runtime = require("react/jsx-runtime");
var iconMap = {
  FontColorsOutlined: "\u{1F4DD}",
  MailOutlined: "\u2709\uFE0F",
  PhoneOutlined: "\u{1F4DE}",
  LockOutlined: "\u{1F512}",
  FontSizeOutlined: "\u{1F522}",
  AlignLeftOutlined: "\u{1F4C4}",
  EllipsisOutlined: "...",
  CheckSquareOutlined: "\u2611\uFE0F",
  DownOutlined: "\u{1F53D}",
  SwitcherOutlined: "\u{1F518}",
  FolderOutlined: "\u{1F4C1}",
  TableOutlined: "\u{1F4CA}",
  SwapOutlined: "\u21C4",
  CheckCircleOutlined: "\u2705",
  FieldBinaryOutlined: "01",
  GroupOutlined: "\u{1F5C2}\uFE0F",
  FileOutlined: "\u{1F4CE}",
  CalendarOutlined: "\u{1F4C5}"
};
var FieldComponent = ({
  type,
  label,
  icon,
  onAddField
}) => {
  const IconSymbol = iconMap[icon] || "\u{1F4C4}";
  const { ref, isDragging } = (0, import_core.useDraggable)({
    id: type,
    type: "item",
    data: {
      type
    },
    feedback: "clone"
  });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "div",
    {
      className: "field-component-card",
      onClick: () => onAddField(type),
      ref,
      "data-dragging": isDragging,
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "field-component-content", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "field-icon", children: IconSymbol }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "field-label", children: label })
      ] })
    }
  );
};
var FieldPalette = ({ onAddField }) => {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "field-palette", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", { className: "palette-title", children: "Form Components" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "palette-grid", children: fieldTypes.map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      FieldComponent,
      {
        type: field.type,
        label: field.label,
        icon: field.icon,
        onAddField
      },
      field.type
    )) })
  ] });
};

// src/builder/components/form-canvas/FormCanvas.tsx
var import_core2 = require("@dnd-kit/core");

// src/context/drop-context.tsx
var import_react = require("react");
var import_jsx_runtime2 = require("react/jsx-runtime");
var DropContext = (0, import_react.createContext)(void 0);
function useDropContext() {
  const ctx = (0, import_react.useContext)(DropContext);
  if (!ctx) {
    throw new Error("useDropContext must be used inside <DropProvider>");
  }
  return ctx;
}

// src/builder/components/form-canvas/FieldCard.tsx
var import_sortable = require("@dnd-kit/react/sortable");
var import_react3 = require("react");

// src/builder/components/RenderNormalFieldPreview.tsx
var import_react2 = require("react");
var import_jsx_runtime3 = require("react/jsx-runtime");
var DynamicTablePreview = ({
  field
}) => {
  const columns = (0, import_react2.useMemo)(
    () => field.fields?.map((col) => ({
      title: col.label,
      key: col.id
    })) || [],
    [field.fields]
  );
  const sampleData = (0, import_react2.useMemo)(
    () => [
      {
        key: "1",
        ...field.fields?.reduce((acc, col) => {
          acc[col.id] = "";
          return acc;
        }, {})
      }
    ],
    [field.fields]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("table", { className: "preview-table", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("tr", { children: columns.map((col) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { children: col.title }, col.key)) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("tbody", { children: sampleData.map((row) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("tr", { children: columns.map((col) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", {}, col.key)) }, row.key)) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "preview-btn-dashed", disabled: true, children: "+ Add Row" })
  ] });
};
var renderNormalFieldPreview = (field) => {
  switch (field.component) {
    case "text" /* TEXT */:
    case "email" /* EMAIL */:
    case "tel" /* TEL */:
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "input",
        {
          type: field.component === "tel" /* TEL */ ? "tel" : "text",
          className: "preview-input",
          placeholder: field.placeholder,
          disabled: true
        }
      );
    case "password" /* PASSWORD */:
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "input",
        {
          type: "password",
          className: "preview-input",
          placeholder: field.placeholder,
          disabled: true
        }
      );
    case "number" /* NUMBER */:
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "input",
        {
          type: "number",
          className: "preview-input",
          placeholder: field.placeholder,
          disabled: true
        }
      );
    case "textarea" /* TEXTAREA */:
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "textarea",
        {
          className: "preview-textarea",
          placeholder: field.placeholder,
          rows: 4,
          disabled: true
        }
      );
    case "datePicker" /* DATE_PICKER */:
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { type: "date", className: "preview-input", disabled: true });
    case "radio" /* RADIO */:
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "preview-radio-group", children: field.options?.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "preview-radio-label", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "input",
          {
            type: "radio",
            name: field.id,
            className: "preview-radio-input",
            value: opt.value,
            checked: idx === 0,
            disabled: true
          }
        ),
        opt.label
      ] }, opt.id || idx)) });
    case "checkBox" /* CHECK_BOX */:
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "preview-checkbox-group", children: field.options?.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
        "label",
        {
          className: "preview-checkbox-label",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "checkbox",
                className: "preview-checkbox-input",
                value: opt.value,
                disabled: true
              }
            ),
            opt.label
          ]
        },
        opt.id || `checkbox-${idx}`
      )) });
    case "select" /* SELECT */:
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("select", { className: "preview-select", disabled: true, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "", children: field.placeholder || "Select an option" }),
        field.options?.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: opt.value, children: opt.label }, opt.value))
      ] });
    case "switch" /* SWITCH */:
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "preview-switch" });
    case "file" /* FILE */:
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "preview-file-upload", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "preview-upload-btn", disabled: true, children: "\u{1F4C1} Upload" }) });
    case "dynamicTable" /* DYNAMIC_TABLE */:
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(DynamicTablePreview, { field });
    default:
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "input",
        {
          type: "text",
          className: "preview-input",
          placeholder: field.placeholder,
          disabled: true
        }
      );
  }
};

// src/builder/components/form-canvas/ActionButtons.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
var ActionButtons = ({
  onDuplicate,
  onDelete,
  field,
  index
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "action-buttons", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "button",
      {
        type: "button",
        className: "action-btn",
        title: "Duplicate",
        onClick: (e) => {
          e.stopPropagation();
          onDuplicate(field.id, index);
        },
        children: "\u{1F4C4}"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "button",
      {
        type: "button",
        className: "action-btn danger",
        title: "Delete",
        onClick: (e) => {
          e.stopPropagation();
          onDelete(field.id);
        },
        children: "\u{1F5D1}\uFE0F"
      }
    )
  ] });
};

// src/builder/components/form-canvas/GroupSubFormCanvas.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
var subFormFieldTypes = fieldTypes.filter(
  (f) => f.type !== "group" /* GROUP */
);
var GroupSubFormCanvas = ({
  groupField,
  selectedChildId,
  onSelectChild,
  onAddChildField,
  onDeleteChild,
  onDuplicateChild
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "group-subform", children: [
    groupField.fields?.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "subform-empty", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { fontSize: "24px", marginBottom: "8px" }, children: "\u{1F4ED}" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { fontSize: "12px", color: "#999" }, children: "No child fields" })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "subform-list", children: groupField.fields?.map((child, index) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      "div",
      {
        onClick: (e) => {
          e.stopPropagation();
          onSelectChild(child.id);
        },
        className: `subform-item ${selectedChildId === child.id ? "selected" : ""}`,
        children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "subform-item-content", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { style: { cursor: "grab", marginTop: "2px" }, children: "\u22EE\u22EE" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { flex: 1 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "subform-header", children: [
              child.component !== "file" /* FILE */ && child.validation?.some(
                (r) => r.type === "required" /* REQUIRED */
              ) && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { style: { color: "#ff4d4f" }, children: "*" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: child.label })
            ] }),
            renderNormalFieldPreview(child)
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            ActionButtons,
            {
              onDuplicate: onDuplicateChild,
              onDelete: onDeleteChild,
              field: child,
              index
            }
          )
        ] })
      },
      child.id
    )) }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "add-child-btn-wrapper", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
      "select",
      {
        className: "add-child-select",
        value: "",
        onChange: (e) => {
          if (e.target.value) {
            onAddChildField(e.target.value);
          }
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: "", disabled: true, children: "+ Add Child Field" }),
          subFormFieldTypes.map((type) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: type.type, children: type.label }, type.type))
        ]
      }
    ) })
  ] });
};

// src/builder/components/form-canvas/FieldCard.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function isNormalFormField(field) {
  return "id" in field && "label" in field && "fieldName" in field;
}
function isRequiredNormalField(field) {
  if (!isNormalFormField(field)) {
    return false;
  }
  return field.validation?.some((rule) => rule.type === "required" /* REQUIRED */) ?? false;
}
function isNormalOrDynamic(field) {
  return field.component !== "group" /* GROUP */;
}
var FieldCard = ({
  index,
  field,
  isSelected,
  onSelect,
  onDelete,
  onDuplicate,
  selectedChildId,
  onSelectChild,
  onUpdateGroupField
}) => {
  const { ref } = (0, import_sortable.useSortable)({
    id: field.id,
    type: "sortable",
    index,
    accept: ["sortable", "item"]
  });
  const { dropIndex } = useDropContext();
  const groupField = field.component === "group" /* GROUP */ ? field : null;
  const handleAddChildField = (0, import_react3.useCallback)(
    (type) => {
      if (!groupField) return;
      const newChild = type === "radio" /* RADIO */ || type === "checkBox" /* CHECK_BOX */ || type === "select" /* SELECT */ ? {
        id: `child_${Date.now()}`,
        component: type,
        label: type.toUpperCase(),
        fieldName: `child_${Date.now()}`,
        placeholder: "",
        options: [
          { id: "option_1", label: "Option 1", value: "option1" }
        ]
      } : {
        id: `child_${Date.now()}`,
        component: type,
        label: type.toUpperCase(),
        fieldName: `child_${Date.now()}`,
        placeholder: ""
      };
      onUpdateGroupField?.({
        ...groupField,
        fields: [...groupField.fields || [], newChild]
      });
    },
    [groupField, onUpdateGroupField]
  );
  const handleDeleteChild = (0, import_react3.useCallback)(
    (childId) => {
      if (!groupField) return;
      onUpdateGroupField?.({
        ...groupField,
        fields: groupField.fields.filter((f) => f.id !== childId)
      });
    },
    [groupField, onUpdateGroupField]
  );
  const handleDuplicateChild = (0, import_react3.useCallback)(
    (childId) => {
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
              fieldName: `${childToDuplicate.fieldName}_copy`
            }
          ]
        });
      }
    },
    [groupField, onUpdateGroupField]
  );
  const renderFieldPreview = () => {
    if (field.component === "group" /* GROUP */ && groupField) {
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "group-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "group-card-title", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: field.label }),
          groupField.displayCondition && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "display-condition-tag", children: [
            "Show when: ",
            groupField.displayCondition.field,
            " ",
            groupField.displayCondition.operator,
            " ",
            groupField.displayCondition.value
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "group-card-body", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          GroupSubFormCanvas,
          {
            groupField,
            selectedChildId: selectedChildId || null,
            onSelectChild: onSelectChild || (() => {
            }),
            onAddChildField: handleAddChildField,
            onDeleteChild: handleDeleteChild,
            onDuplicateChild: handleDuplicateChild
          }
        ) })
      ] });
    }
    if (isNormalOrDynamic(field)) {
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { children: renderNormalFieldPreview(field) });
    }
    return null;
  };
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { ref, className: "field-card-container", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      "div",
      {
        className: "field-drop-indicator",
        style: {
          opacity: dropIndex === index ? 1 : 0
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
      "div",
      {
        className: `field-card ${isSelected ? "selected" : ""}`,
        onClick: () => onSelect(field.id),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "drag-handle", children: "\u22EE\u22EE" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "field-card-content", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "field-card-header", children: [
              isRequiredNormalField(field) && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "required-asterisk", children: "*" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: field.label })
            ] }),
            renderFieldPreview()
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            ActionButtons,
            {
              onDuplicate,
              onDelete,
              field,
              index
            }
          )
        ]
      }
    )
  ] });
};

// src/builder/components/form-canvas/FormCanvas.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
var FormCanvas = ({
  fields,
  selectedFieldId,
  selectedChildId,
  onSelectField,
  onSelectChild,
  onDeleteField,
  onDuplicateField,
  onUpdateGroupField
}) => {
  const { ref } = (0, import_core2.useDroppable)({
    id: "form-canvas",
    type: "column",
    accept: ["sortable"]
  });
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "form-canvas-card", ref, children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "form-canvas-header", children: "Your Form" }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "form-canvas-body", children: fields.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "form-canvas-empty", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "empty-icon", children: "\u{1F4ED}" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "empty-text", children: "No fields yet" })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "canvas-fields", children: fields.map((field, index) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      FieldCard,
      {
        index,
        field,
        isSelected: field.id === selectedFieldId,
        onSelect: onSelectField,
        onDelete: onDeleteField,
        onDuplicate: onDuplicateField,
        selectedChildId,
        onSelectChild,
        onUpdateGroupField: (updatedGroup) => onUpdateGroupField?.(field.id, updatedGroup)
      },
      `${field.id}`
    )) }) })
  ] });
};

// src/builder/hooks/usePropertiesHandlers.ts
function usePropertiesHandlers(params) {
  const {
    currentField,
    isChildMode,
    formData,
    onUpdateField,
    onUpdateChildField
  } = params;
  const emitUpdate = (updatedField) => {
    if (isChildMode && onUpdateChildField) {
      onUpdateChildField(updatedField);
    } else {
      onUpdateField(updatedField);
    }
  };
  const handleChange = (key, value) => {
    if (!currentField) return;
    const newFormData = { ...formData, [key]: value };
    const isGroup = currentField.component === "group" /* GROUP */;
    const isDynamicTable = currentField.component === "dynamicTable" /* DYNAMIC_TABLE */;
    const isFile = currentField.component === "file" /* FILE */;
    let updatedField;
    if (isGroup) {
      const groupField = currentField;
      updatedField = {
        ...groupField,
        label: newFormData.label,
        displayCondition: newFormData.conditionalField ? {
          field: newFormData.conditionalField,
          operator: newFormData.conditionalOperator || "==" /* EQUAL */,
          value: newFormData.conditionalValue || ""
        } : void 0
      };
    } else if (isDynamicTable) {
      const tableField = currentField;
      updatedField = {
        ...tableField,
        label: newFormData.label,
        fieldName: newFormData.fieldName
      };
    } else if (isFile) {
      const fileField = currentField;
      updatedField = {
        ...fileField,
        label: newFormData.label,
        fieldName: newFormData.fieldName,
        acceptMultiple: newFormData.acceptMultiple
      };
    } else {
      updatedField = {
        ...currentField,
        label: newFormData.label,
        fieldName: newFormData.fieldName,
        placeholder: newFormData.placeholder,
        options: newFormData.options
      };
    }
    emitUpdate(updatedField);
  };
  const getCurrentDynamicTable = () => {
    if (!currentField || currentField.component !== "dynamicTable" /* DYNAMIC_TABLE */) {
      return null;
    }
    return currentField;
  };
  const updateDynamicTableColumn = (index, patch) => {
    const table = getCurrentDynamicTable();
    if (!table) return;
    const newCols = table.fields.map(
      (c, i) => i === index ? { ...c, ...patch } : c
    );
    const updatedTable = { ...table, fields: newCols };
    emitUpdate(updatedTable);
  };
  const updateDynamicTableValidation = (index, next) => {
    const table = getCurrentDynamicTable();
    if (!table) return;
    const col = table.fields[index];
    const isText = col.component === "text" /* TEXT */;
    const rules = [];
    if (next.required) rules.push({ type: "required" /* REQUIRED */ });
    if (isText) {
      if (typeof next.minLength === "number")
        rules.push({ type: "minLength" /* MIN_LENGTH */, value: next.minLength });
      if (typeof next.maxLength === "number")
        rules.push({ type: "maxLength" /* MAX_LENGTH */, value: next.maxLength });
    }
    updateDynamicTableColumn(index, { validation: rules });
  };
  const deleteDynamicTableColumn = (index) => {
    const table = getCurrentDynamicTable();
    if (!table) return;
    const newCols = table.fields.filter((_, i) => i !== index);
    const updatedTable = { ...table, fields: newCols };
    emitUpdate(updatedTable);
  };
  const addDynamicTableColumn = () => {
    const table = getCurrentDynamicTable();
    if (!table) return;
    const newColId = `col_${Date.now()}`;
    const newCol = {
      id: newColId,
      component: "text" /* TEXT */,
      label: "New Column",
      fieldName: `field_${(table.fields?.length || 0) + 1}`,
      validation: []
    };
    const updatedTable = {
      ...table,
      fields: [...table.fields || [], newCol]
    };
    emitUpdate(updatedTable);
  };
  return {
    handleChange,
    updateDynamicTableColumn,
    updateDynamicTableValidation,
    deleteDynamicTableColumn,
    addDynamicTableColumn
  };
}

// src/builder/hooks/usePropertiesPanelState.ts
var import_react4 = require("react");
function usePropertiesPanelState(params) {
  const { field, selectedChildId, selectedChildField } = params;
  const isChildMode = !!selectedChildId && !!selectedChildField;
  const currentField = isChildMode ? selectedChildField : field;
  const formData = (0, import_react4.useMemo)(() => {
    if (!currentField) return {};
    const groupField = currentField;
    const fileField = currentField;
    const isGroup2 = currentField.component === "group" /* GROUP */;
    const isFile2 = currentField.component === "file" /* FILE */;
    return {
      label: currentField.label,
      fieldName: currentField.fieldName || "",
      placeholder: currentField.placeholder || "",
      options: currentField.options || [],
      // Conditional Logic (Group Fields)
      conditionalField: isGroup2 ? groupField.displayCondition?.field || "" : "",
      conditionalOperator: isGroup2 ? groupField.displayCondition?.operator || "==" /* EQUAL */ : "==" /* EQUAL */,
      conditionalValue: isGroup2 ? groupField.displayCondition?.value || "" : "",
      // File Properties
      maxSize: isFile2 ? fileField.maxSize : void 0,
      acceptMultiple: isFile2 ? fileField.acceptMultiple : false
    };
  }, [currentField]);
  const hasOptions = !!currentField && [
    "radio" /* RADIO */,
    "checkBox" /* CHECK_BOX */,
    "select" /* SELECT */
  ].includes(currentField.component);
  const isGroup = !!currentField && currentField.component === "group" /* GROUP */;
  const isDynamicTable = !!currentField && currentField.component === "dynamicTable" /* DYNAMIC_TABLE */;
  const isFile = !!currentField && currentField.component === "file" /* FILE */;
  const hasPlaceholder = !!currentField && [
    "text" /* TEXT */,
    "email" /* EMAIL */,
    "tel" /* TEL */,
    "password" /* PASSWORD */,
    "number" /* NUMBER */,
    "textarea" /* TEXTAREA */,
    "select" /* SELECT */
  ].includes(currentField.component);
  return {
    isChildMode,
    currentField,
    formData,
    hasOptions,
    isGroup,
    isDynamicTable,
    isFile,
    hasPlaceholder
  };
}

// src/builder/components/properties-panel/BasicSettingsSection.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
var BasicSettingsSection = ({
  currentField,
  formData,
  isGroup,
  isFile,
  hasPlaceholder,
  onChange
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "basic-settings-section", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "form-item", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("label", { children: "Field ID" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("input", { className: "form-input", value: currentField.id, disabled: true })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "form-item", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("label", { children: "Label" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        "input",
        {
          className: "form-input",
          value: formData.label || "",
          onChange: (e) => onChange("label", e.target.value)
        }
      )
    ] }),
    !isGroup && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "form-item", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("label", { children: "Field Name" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        "input",
        {
          className: "form-input",
          value: formData.fieldName || "",
          onChange: (e) => onChange("fieldName", e.target.value)
        }
      )
    ] }),
    hasPlaceholder && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "form-item", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("label", { children: "Placeholder" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        "input",
        {
          className: "form-input",
          value: formData.placeholder || "",
          onChange: (e) => onChange("placeholder", e.target.value)
        }
      )
    ] }),
    isFile && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "form-item", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("label", { children: "Max Size" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          "input",
          {
            type: "number",
            className: "form-input",
            min: 1,
            max: 100,
            value: formData.maxSize,
            disabled: true
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "form-item", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "form-switch-label", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { style: { marginRight: 8 }, children: "Accept Multiple" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          "input",
          {
            type: "checkbox",
            className: "form-switch",
            checked: formData.acceptMultiple,
            onChange: (e) => onChange("acceptMultiple", e.target.checked)
          }
        )
      ] }) })
    ] })
  ] });
};

// src/builder/components/properties-panel/DynamicTableColumnsEditor.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
var DynamicTableColumnsEditor = ({
  tableField,
  updateDynamicTableColumn,
  updateDynamicTableValidation,
  deleteDynamicTableColumn,
  addDynamicTableColumn
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dynamic-table-editor", children: [
    (tableField.fields || []).map((col, idx) => {
      const isText = col.component === "text" /* TEXT */;
      const required = !!col.validation?.some(
        (v) => v.type === "required" /* REQUIRED */
      );
      const minLengthRule = col.validation?.find(
        (v) => v.type === "minLength" /* MIN_LENGTH */
      );
      const maxLengthRule = col.validation?.find(
        (v) => v.type === "maxLength" /* MAX_LENGTH */
      );
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "column-card", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "column-content", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "column-main", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "column-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("label", { className: "column-label", children: "Label" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              "input",
              {
                className: "column-input",
                value: col.label,
                onChange: (e) => updateDynamicTableColumn(idx, {
                  label: e.target.value
                })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "column-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("label", { className: "column-label", children: "Field Name" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              "input",
              {
                className: "column-input",
                value: col.fieldName,
                onChange: (e) => updateDynamicTableColumn(idx, {
                  fieldName: e.target.value
                })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "column-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("label", { className: "column-label", children: "Type" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              "select",
              {
                value: col.component,
                className: "column-select",
                onChange: (e) => {
                  const nextComponent = e.target.value;
                  const base = { component: nextComponent };
                  const rules = required ? [{ type: "required" /* REQUIRED */ }] : [];
                  updateDynamicTableColumn(idx, {
                    ...base,
                    validation: rules
                  });
                },
                children: getAvailableTableChildOptions().map((opt) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("option", { value: opt.value, children: opt.label }, opt.value))
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "column-options", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("label", { className: "checkbox-label", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                "input",
                {
                  type: "checkbox",
                  checked: required,
                  onChange: (e) => updateDynamicTableValidation(idx, {
                    required: e.target.checked,
                    minLength: minLengthRule?.value,
                    maxLength: maxLengthRule?.value
                  })
                }
              ),
              "Required"
            ] }),
            isText && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "validation-group", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "validation-sublabel", children: "Min Length" }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  "input",
                  {
                    type: "number",
                    className: "column-input",
                    style: { width: "80px" },
                    min: 0,
                    value: typeof minLengthRule?.value === "number" ? minLengthRule.value : "",
                    onChange: (e) => {
                      const val = e.target.value ? Number(e.target.value) : null;
                      updateDynamicTableValidation(idx, {
                        required,
                        minLength: typeof val === "number" ? val : null,
                        maxLength: maxLengthRule?.value
                      });
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "validation-group", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "validation-sublabel", children: "Max Length" }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  "input",
                  {
                    type: "number",
                    className: "column-input",
                    style: { width: "80px" },
                    min: 0,
                    value: typeof maxLengthRule?.value === "number" ? maxLengthRule.value : "",
                    onChange: (e) => {
                      const val = e.target.value ? Number(e.target.value) : null;
                      updateDynamicTableValidation(idx, {
                        required,
                        minLength: minLengthRule?.value,
                        maxLength: typeof val === "number" ? val : null
                      });
                    }
                  }
                )
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          "button",
          {
            className: "column-delete-btn",
            onClick: () => deleteDynamicTableColumn(idx),
            children: "Delete"
          }
        ) })
      ] }) }, col.id);
    }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      "button",
      {
        type: "button",
        className: "column-add-btn",
        onClick: () => addDynamicTableColumn(),
        children: "+ Add Column"
      }
    )
  ] });
};

// src/builder/components/properties-panel/GroupConditionalSection.tsx
var import_jsx_runtime10 = require("react/jsx-runtime");
var GroupConditionalSection = ({ allFields, currentFieldId, formData, onChange }) => {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "group-conditional-section", children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "conditional-field", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("label", { className: "conditional-label", children: "Field" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
        "select",
        {
          className: "conditional-select",
          value: formData.conditionalField || "",
          onChange: (e) => onChange("conditionalField", e.target.value),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("option", { value: "", children: "(None)" }),
            allFields.filter(
              (f) => f.id !== currentFieldId && f.component !== "group" /* GROUP */
            ).map((f) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("option", { value: f.fieldName, children: f.label }, f.id))
          ]
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "conditional-field", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("label", { className: "conditional-label", children: "Operator" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
        "select",
        {
          className: "conditional-select",
          value: formData.conditionalOperator || "==" /* EQUAL */,
          onChange: (e) => onChange("conditionalOperator", e.target.value),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("option", { value: "==" /* EQUAL */, children: "==" }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("option", { value: "!=" /* NOT_EQUAL */, children: "!=" }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("option", { value: ">" /* GREATER_THAN */, children: ">" }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("option", { value: "<" /* LESS_THAN */, children: "<" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "conditional-field", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("label", { className: "conditional-label", children: "Value" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        "input",
        {
          className: "conditional-input",
          value: formData.conditionalValue || "",
          onChange: (e) => onChange("conditionalValue", e.target.value)
        }
      )
    ] })
  ] });
};

// src/builder/components/properties-panel/OptionsEditor.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
var OptionsEditor = ({ options = [], onChange }) => {
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "options-editor", children: [
    options?.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
      "div",
      {
        className: "option-row",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "input",
            {
              className: "option-input",
              value: opt.label || "",
              onChange: (e) => {
                const newOptions = [...options];
                newOptions[idx] = { ...opt, label: e.target.value };
                onChange(newOptions);
              },
              placeholder: "Option label"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "input",
            {
              className: "option-input",
              value: opt.value || "",
              onChange: (e) => {
                const newOptions = [...options];
                newOptions[idx] = { ...opt, value: e.target.value };
                onChange(newOptions);
              },
              placeholder: "Value"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "button",
            {
              className: "option-remove-btn",
              onClick: () => {
                const newOptions = options.filter(
                  (_, i) => i !== idx
                );
                onChange(newOptions);
              },
              title: "Remove option",
              children: "\xD7"
            }
          )
        ]
      },
      opt.id || `form_option_${idx}`
    )),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      "button",
      {
        type: "button",
        onClick: () => {
          const newOptions = [
            ...options || [],
            { id: "option_" + Date.now(), label: "", value: "" }
          ];
          onChange(newOptions);
        },
        className: "option-add-btn",
        children: "+ Add Option"
      }
    )
  ] });
};

// src/builder/components/properties-panel/ValidationRulesEditor.tsx
var import_react5 = require("react");
var import_jsx_runtime12 = require("react/jsx-runtime");
var ValidationRulesEditor = ({
  field,
  onUpdateField
}) => {
  const [rules, setRules] = (0, import_react5.useState)([]);
  (0, import_react5.useEffect)(() => {
    setRules(field.validation || []);
  }, [field]);
  const addRule = (type) => {
    if (!type) return;
    const newRule = {
      type,
      message: ""
    };
    const updatedRules = [...rules, newRule];
    setRules(updatedRules);
    onUpdateField({ ...field, validation: updatedRules });
  };
  const removeRule = (index) => {
    const updatedRules = rules.filter((_, i) => i !== index);
    setRules(updatedRules);
    onUpdateField({ ...field, validation: updatedRules });
  };
  const updateRule = (index, updates) => {
    const updatedRules = rules.map(
      (rule, i) => i === index ? { ...rule, ...updates } : rule
    );
    setRules(updatedRules);
    onUpdateField({ ...field, validation: updatedRules });
  };
  const filteredOptions = (0, import_react5.useMemo)(
    () => getAvailableValidationOptions(field.component).filter(
      (o) => !rules.some((r) => r.type === o.value)
    ),
    [rules, field.component]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { children: [
    rules.map((rule, index) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "validation-rule-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "validation-header", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("label", { className: "validation-label", children: "Validation Type" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "validation-value", children: getValidationTypeLabel(rule.type) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          "button",
          {
            className: "validation-remove-btn",
            onClick: () => removeRule(index),
            disabled: rule.required,
            children: "\xD7"
          }
        )
      ] }),
      [
        "minLength" /* MIN_LENGTH */,
        "maxLength" /* MAX_LENGTH */,
        "min" /* MIN */,
        "max" /* MAX */
      ].includes(rule.type) && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "validation-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("label", { className: "validation-label", children: "Value" }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          "input",
          {
            type: "number",
            className: "validation-input",
            value: rule.value || "",
            onChange: (e) => updateRule(index, { value: Number(e.target.value) || 0 }),
            placeholder: "Enter value",
            min: 1,
            disabled: rule.required
          }
        )
      ] }),
      rule.type === "regex" /* REGEX */ && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "validation-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("label", { className: "validation-label", children: "Regex Pattern" }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          "input",
          {
            type: "text",
            className: "validation-input",
            value: rule.value || "",
            onChange: (e) => updateRule(index, { value: e.target.value }),
            placeholder: "Enter regex pattern",
            disabled: rule.required
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "validation-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("label", { className: "validation-label", children: "Error Message" }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          "input",
          {
            type: "text",
            className: "validation-input",
            value: rule.message || "",
            onChange: (e) => updateRule(index, { message: e.target.value }),
            placeholder: "Enter custom error message",
            disabled: rule.required
          }
        )
      ] })
    ] }, index)),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
      "select",
      {
        className: "validation-select",
        disabled: !filteredOptions || filteredOptions.length === 0,
        value: "",
        onChange: (e) => {
          addRule(e.target.value);
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("option", { value: "", disabled: true, children: "Add Validation Rule" }),
          filteredOptions.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("option", { value: opt.value, children: opt.label }, opt.value))
        ]
      }
    )
  ] });
};

// src/builder/components/properties-panel/PropertiesPanel.tsx
var import_jsx_runtime13 = require("react/jsx-runtime");
var PropertiesPanel = ({
  field,
  selectedChildId,
  onSelectChild,
  selectedChildField,
  allFields,
  onUpdateField,
  onUpdateChildField
}) => {
  const {
    isChildMode,
    currentField,
    formData,
    hasOptions,
    isGroup,
    isDynamicTable,
    isFile,
    hasPlaceholder
  } = usePropertiesPanelState({ field, selectedChildId, selectedChildField });
  const {
    handleChange,
    updateDynamicTableColumn,
    updateDynamicTableValidation,
    deleteDynamicTableColumn,
    addDynamicTableColumn
  } = usePropertiesHandlers({
    currentField,
    isChildMode,
    formData,
    onUpdateField,
    onUpdateChildField
  });
  if (!field && !isChildMode) {
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "pp-empty-card", children: "Select a field to edit" });
  }
  if (!currentField) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "properties-panel-card", style: { maxHeight: "calc(100vh - 112px)", overflowY: "auto" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "properties-panel-header", children: [
      isChildMode && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
        "span",
        {
          className: "pp-back-icon",
          onClick: () => onSelectChild?.(null),
          children: "\u2190"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "properties-panel-title", children: isChildMode ? "Child Field Properties" : "Field Properties" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "properties-panel-body", children: [
      isChildMode && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "pp-alert", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("strong", { children: field?.label }),
        " \u2192 ",
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("em", { children: currentField.label })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "pp-divider", children: "Basic Settings" }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
        BasicSettingsSection,
        {
          currentField,
          formData,
          isGroup,
          isFile,
          hasPlaceholder,
          onChange: handleChange
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "mb-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "pp-divider", children: "Field Component Type" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "pp-tag font-mono text-sm", children: getFormComponentLabel(currentField.component).toUpperCase() })
      ] }),
      hasOptions && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "pp-divider", children: "Options" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          OptionsEditor,
          {
            options: formData.options,
            onChange: (opts) => handleChange("options", opts)
          }
        )
      ] }),
      isGroup && !isChildMode && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "pp-divider", children: "Display Condition" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          GroupConditionalSection,
          {
            allFields,
            currentFieldId: currentField.id,
            formData,
            onChange: handleChange
          }
        )
      ] }),
      !isGroup && !isDynamicTable && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "mb-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "pp-divider", children: "Validation Rules" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          ValidationRulesEditor,
          {
            field: currentField,
            onUpdateField: isChildMode ? onUpdateChildField : onUpdateField
          }
        )
      ] }),
      isDynamicTable && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "pp-divider", children: "Table Columns" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          DynamicTableColumnsEditor,
          {
            tableField: currentField,
            updateDynamicTableColumn,
            updateDynamicTableValidation,
            deleteDynamicTableColumn,
            addDynamicTableColumn
          }
        )
      ] }),
      !isChildMode && field?.component === "group" /* GROUP */ && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "pp-divider", children: "Child Fields" }),
        field.fields && field.fields.length > 0 ? field.fields.map((child) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
          "div",
          {
            className: "pp-child-card",
            onClick: () => onSelectChild?.(child.id),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "pp-child-header", children: [
                child.validation?.some(
                  (r) => r.type === "required" /* REQUIRED */
                ) && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "pp-tag-error", children: "*" }),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: child.label })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "pp-child-meta", children: [
                child.component,
                " ",
                child.fieldName
              ] })
            ]
          },
          child.id
        )) : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { style: { color: "#00000073" }, children: "No child fields yet" })
      ] })
    ] })
  ] });
};

// src/preview/components/FinalFormPreview.tsx
var import_react8 = require("react");

// src/renderer/components/DynamicFormItem.tsx
var import_react7 = require("react");

// src/renderer/FormContext.tsx
var import_react6 = require("react");
var import_jsx_runtime14 = require("react/jsx-runtime");
var FormContext = (0, import_react6.createContext)(void 0);
var FormProvider = ({ children, initialValues = {}, onValuesChange }) => {
  const [values, setValues] = (0, import_react6.useState)(initialValues);
  const [errors, setErrors] = (0, import_react6.useState)({});
  const [touched, setTouched] = (0, import_react6.useState)({});
  const [rules, setRules] = (0, import_react6.useState)({});
  const registerField = (0, import_react6.useCallback)((name, fieldRules) => {
    if (fieldRules) {
      setRules((prev) => ({ ...prev, [name]: fieldRules }));
    }
  }, []);
  const handleChange = (0, import_react6.useCallback)((name, value) => {
    setValues((prev) => {
      const newValues = { ...prev, [name]: value };
      if (onValuesChange) {
        onValuesChange({ [name]: value }, newValues);
      }
      return newValues;
    });
  }, [onValuesChange]);
  const handleBlur = (0, import_react6.useCallback)((name) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
  }, []);
  const validate = (0, import_react6.useCallback)(() => {
    const newErrors = {};
    let isValid = true;
    Object.keys(rules).forEach((name) => {
      const fieldRules = rules[name];
      const value = values[name];
      fieldRules?.forEach((rule) => {
        if (rule.required && !value && value !== 0) {
          newErrors[name] = rule.message || "Required field";
          isValid = false;
        }
      });
    });
    setErrors(newErrors);
    return isValid;
  }, [rules, values]);
  const submitShape = (0, import_react6.useCallback)((onFinish) => (e) => {
    e.preventDefault();
    if (validate()) {
      onFinish(values);
    }
  }, [validate, values]);
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(FormContext.Provider, { value: {
    values,
    setValues,
    errors,
    touched,
    handleChange,
    handleBlur,
    registerField,
    submitShape
  }, children });
};
var useFormContext = () => {
  const context = (0, import_react6.useContext)(FormContext);
  if (!context) {
    throw new Error("useFormContext must be used within a FormProvider");
  }
  return context;
};
var useWatch = (name) => {
  const context = (0, import_react6.useContext)(FormContext);
  if (!context || !name) return void 0;
  return context.values[name];
};

// src/renderer/components/DynamicFormItem.tsx
var import_jsx_runtime15 = require("react/jsx-runtime");
var FormLabel = ({ label, required }) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("label", { className: "form-label", children: [
  required && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { style: { color: "#ff4d4f", marginRight: 4 }, children: "*" }),
  label
] });
var FormError = ({ error }) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "form-error-msg", children: error });
function DynamicFormItem({ field, parentName }) {
  const { values, handleChange, handleBlur, registerField, errors, touched } = useFormContext();
  const isGroup = field.component === "group" /* GROUP */;
  const groupField = isGroup ? field : void 0;
  const watchFieldName = groupField?.displayCondition?.field;
  const watchedValue = useWatch(watchFieldName);
  const getFieldName = (f) => {
    if ("fieldName" in f) {
      return parentName ? `${parentName}.${f.fieldName}` : f.fieldName;
    }
    return field.id;
  };
  const fieldName = getFieldName(field);
  const errorMessage = errors[fieldName];
  const hasError = !!errorMessage && touched[fieldName];
  (0, import_react7.useEffect)(() => {
    if (!isGroup && "validation" in field) {
      registerField(fieldName, field.validation);
    }
  }, [registerField, fieldName, isGroup, field]);
  if (isGroup) {
    if (groupField && (groupField.displayCondition && parseCondition(groupField.displayCondition, { [watchFieldName]: watchedValue }) || !groupField.displayCondition)) {
      return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "group-container", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "group-title", children: field.label }),
        groupField.fields.map((childField, index) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          DynamicFormItem,
          {
            field: childField,
            parentName
          },
          `${field.id}-${index}`
        ))
      ] });
    }
    return null;
  }
  const renderInput = () => {
    const value = values[fieldName] !== void 0 ? values[fieldName] : "";
    switch (field.component) {
      case "text" /* TEXT */:
      case "email" /* EMAIL */:
      case "tel" /* TEL */:
      case "password" /* PASSWORD */:
      case "number" /* NUMBER */:
        return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          "input",
          {
            type: field.component === "tel" /* TEL */ ? "tel" : field.component === "number" /* NUMBER */ ? "number" : field.component === "password" /* PASSWORD */ ? "password" : "text",
            className: `form-control ${hasError ? "error" : ""}`,
            placeholder: field.placeholder,
            value,
            onChange: (e) => handleChange(fieldName, e.target.value),
            onBlur: () => handleBlur(fieldName)
          }
        );
      case "textarea" /* TEXTAREA */:
        return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          "textarea",
          {
            className: `form-control form-textarea ${hasError ? "error" : ""}`,
            placeholder: field.placeholder,
            rows: 4,
            value,
            onChange: (e) => handleChange(fieldName, e.target.value),
            onBlur: () => handleBlur(fieldName)
          }
        );
      case "datePicker" /* DATE_PICKER */:
        return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          "input",
          {
            type: "date",
            className: `form-control ${hasError ? "error" : ""}`,
            value: value ? typeof value === "object" ? "" : value : "",
            onChange: (e) => handleChange(fieldName, e.target.value),
            onBlur: () => handleBlur(fieldName)
          }
        );
      case "radio" /* RADIO */:
        const radioField = field;
        return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "form-radio-group", children: radioField.options?.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("label", { className: "form-radio-label", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
            "input",
            {
              type: "radio",
              name: fieldName,
              value: opt.value,
              checked: value === opt.value,
              onChange: () => handleChange(fieldName, opt.value),
              onBlur: () => handleBlur(fieldName)
            }
          ),
          opt.label
        ] }, `${opt.id}-${idx}`)) });
      case "select" /* SELECT */:
        const selectField = field;
        return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
          "select",
          {
            className: `form-control ${hasError ? "error" : ""}`,
            value,
            onChange: (e) => handleChange(fieldName, e.target.value),
            onBlur: () => handleBlur(fieldName),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("option", { value: "", children: selectField.placeholder || "Select..." }),
              selectField.options?.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("option", { value: opt.value, children: opt.label }, opt.id))
            ]
          }
        );
      case "checkBox" /* CHECK_BOX */:
        const checkBoxField = field;
        const currentChecked = Array.isArray(value) ? value : [];
        return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "form-checkbox-group", children: checkBoxField.options?.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("label", { className: "form-checkbox-label", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
            "input",
            {
              type: "checkbox",
              value: opt.value,
              checked: currentChecked.includes(opt.value),
              onChange: (e) => {
                const newValue = e.target.checked ? [...currentChecked, opt.value] : currentChecked.filter((v) => v !== opt.value);
                handleChange(fieldName, newValue);
              },
              onBlur: () => handleBlur(fieldName)
            }
          ),
          opt.label
        ] }, `${opt.id}-${idx}`)) });
      case "switch" /* SWITCH */:
        return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          "input",
          {
            type: "checkbox",
            className: "form-switch",
            checked: !!value,
            onChange: (e) => handleChange(fieldName, e.target.checked)
          }
        );
      case "file" /* FILE */:
        const fileMsg = value && value.length > 0 ? `${value.length} file(s) selected` : `Max size: ${field.maxSize || maxFileSize}MB`;
        return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "file-upload-container", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("label", { className: "file-upload-label", children: [
            "\u{1F4C2} Upload",
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
              "input",
              {
                type: "file",
                style: { display: "none" },
                multiple: field.acceptMultiple,
                onChange: (e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    handleChange(fieldName, Array.from(e.target.files));
                  }
                }
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { style: { marginTop: 8, fontSize: 12, color: "#666" }, children: fileMsg })
        ] });
      case "dynamicTable" /* DYNAMIC_TABLE */:
        const tableField = field;
        const tableValues = Array.isArray(value) ? value : [];
        const addEntry = () => {
          handleChange(fieldName, [...tableValues, {}]);
        };
        const removeEntry = (index) => {
          const newTableValues = [...tableValues];
          newTableValues.splice(index, 1);
          handleChange(fieldName, newTableValues);
        };
        return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { children: [
          tableValues.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dynamic-table-entry", children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "entry-header", children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { children: [
                "Entry #",
                index + 1
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "remove-entry-btn", onClick: () => removeEntry(index), children: "Remove" })
            ] }),
            tableField.fields?.map((child) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
              DynamicFormItem,
              {
                field: child,
                parentName: `${fieldName}[${index}]`
              },
              child.id
            ))
          ] }, index)),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "add-entry-btn", onClick: addEntry, children: "+ Add New Entry" })
        ] });
      default:
        return null;
    }
  };
  const isRequired = "validation" in field && field.validation?.some((r) => r.type === "required");
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "form-item", children: [
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(FormLabel, { label: field.label, required: isRequired }),
    renderInput(),
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(FormError, { error: errorMessage })
  ] });
}

// src/renderer/components/FormRender.tsx
var import_jsx_runtime16 = require("react/jsx-runtime");
var InnerForm = ({
  formFields,
  onFinish
}) => {
  const { submitShape } = useFormContext();
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("form", { className: "simple-form", onSubmit: submitShape(onFinish), children: [
    formFields.map((field, index) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      DynamicFormItem,
      {
        field
      },
      `${field.id}-${index}`
    )),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "form-item", style: { marginTop: 24 }, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "submit", className: "btn-primary btn-submit-large", children: "Submit" }) })
  ] });
};
var FormRender = ({
  formFields,
  onFinish,
  onValuesChange,
  initialValues
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(FormProvider, { initialValues, onValuesChange, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(InnerForm, { formFields, onFinish }) });
};

// src/preview/components/JsonSchemaPreview.tsx
var import_prism_react_renderer = require("prism-react-renderer");
var import_jsx_runtime17 = require("react/jsx-runtime");
var theme = import_prism_react_renderer.themes.dracula;
var defaultProps = { theme };
function JsonSchemaPreview({ jsonString }) {
  const codeToHighlight = jsonString;
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
    import_prism_react_renderer.Highlight,
    {
      ...defaultProps,
      theme,
      code: codeToHighlight,
      language: "json",
      children: ({ className, style, tokens, getLineProps, getTokenProps }) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
        "pre",
        {
          className,
          style: {
            ...style,
            textAlign: "left",
            margin: "1em 0",
            padding: "0.5em",
            overflow: "scroll"
          },
          children: tokens.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
            "div",
            {
              ...getLineProps({ line }),
              style: { display: "table-row" },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                  "span",
                  {
                    style: {
                      display: "table-cell",
                      textAlign: "right",
                      paddingRight: "1em",
                      userSelect: "none",
                      opacity: 0.5
                    },
                    children: i + 1
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { style: { display: "table-cell" }, children: line.map((token, key) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { ...getTokenProps({ token }) }, key)) })
              ]
            },
            i
          ))
        }
      )
    }
  );
}

// src/preview/components/FinalFormPreview.tsx
var import_jsx_runtime18 = require("react/jsx-runtime");
var FinalFormPreview = ({ formFields }) => {
  const [isModalOpen, setIsModalOpen] = (0, import_react8.useState)(false);
  const [liveValues, setLiveValues] = (0, import_react8.useState)({});
  const [activeTab, setActiveTab] = (0, import_react8.useState)("1");
  const formFieldsString = JSON.stringify(formFields, null, 2);
  const liveValuesString = JSON.stringify(liveValues, null, 2);
  const showModal = () => {
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };
  const onFinish = (values) => {
    console.log("Form Submitted:", values);
    alert("Form submitted! Check console for values.");
    closeModal();
  };
  const handleValuesChange = (changedValues, allValues) => {
    setLiveValues(allValues);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("button", { type: "button", className: "btn-primary", onClick: showModal, children: "\u{1F441}\uFE0F Preview" }),
    isModalOpen && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "preview-modal-overlay", onClick: closeModal, children: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "preview-modal", onClick: (e) => e.stopPropagation(), children: [
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "modal-header", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("h3", { className: "modal-title", children: "Form Preview" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("button", { className: "modal-close-btn", onClick: closeModal, children: "\xD7" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "modal-body", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "preview-tabs", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: `preview-tab ${activeTab === "1" ? "active" : ""}`, onClick: () => setActiveTab("1"), children: "Form Preview" }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: `preview-tab ${activeTab === "2" ? "active" : ""}`, onClick: () => setActiveTab("2"), children: "JSON Schema" }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: `preview-tab ${activeTab === "3" ? "active" : ""}`, onClick: () => setActiveTab("3"), children: "Data JSON" })
        ] }),
        activeTab === "1" && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
          FormRender,
          {
            formFields,
            onFinish,
            onValuesChange: handleValuesChange,
            initialValues: liveValues
          }
        ),
        activeTab === "2" && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(JsonSchemaPreview, { jsonString: formFieldsString }),
        activeTab === "3" && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(JsonSchemaPreview, { jsonString: liveValuesString })
      ] })
    ] }) })
  ] });
};

// src/builder/components/FormBuilder.tsx
var import_core3 = require("@dnd-kit/core");

// src/builder/hooks/useFormBuilder.ts
var import_react9 = require("react");
function useFormBuilder(initialFields) {
  const [fields, setFields] = (0, import_react9.useState)(initialFields);
  const [selectedFieldId, setSelectedFieldId] = (0, import_react9.useState)(null);
  const [selectedChildId, setSelectedChildId] = (0, import_react9.useState)(null);
  const { dropIndex, setDropIndex } = useDropContext();
  const selectedField = fields.find((f) => f.id === selectedFieldId) || null;
  const selectedChildField = (0, import_react9.useMemo)(() => {
    if (!selectedFieldId || !selectedChildId) return null;
    const parent = fields.find((f) => f.id === selectedFieldId);
    return parent?.fields?.find((f) => f.id === selectedChildId) || null;
  }, [fields, selectedFieldId, selectedChildId]);
  const handleAddField = (fieldType, index) => {
    let newField;
    const getLabelForType = (type) => {
      switch (type) {
        case "text" /* TEXT */:
          return "Text";
        case "textarea" /* TEXTAREA */:
          return "Textarea";
        case "email" /* EMAIL */:
          return "Email";
        case "tel" /* TEL */:
          return "Phone";
        case "number" /* NUMBER */:
          return "Number";
        case "password" /* PASSWORD */:
          return "Password";
        case "checkBox" /* CHECK_BOX */:
          return "Checkbox";
        case "radio" /* RADIO */:
          return "Radio";
        case "select" /* SELECT */:
          return "Select";
        case "file" /* FILE */:
          return "File";
        case "group" /* GROUP */:
          return "Group";
        default:
          return type;
      }
    };
    const baseProps = {
      id: `field_${Date.now()}`,
      label: getLabelForType(fieldType),
      fieldName: `field_${Date.now()}`,
      placeholder: "",
      validation: []
    };
    switch (fieldType) {
      case "file" /* FILE */:
        newField = {
          ...baseProps,
          component: "file" /* FILE */,
          maxSize: maxFileSize,
          acceptMultiple: false
        };
        break;
      case "radio" /* RADIO */:
      case "checkBox" /* CHECK_BOX */:
      case "select" /* SELECT */:
        newField = {
          ...baseProps,
          component: fieldType,
          options: [{ id: "option_1", label: "Option 1", value: "option1" }]
        };
        break;
      case "group" /* GROUP */:
        newField = {
          ...baseProps,
          component: fieldType,
          fields: []
          // displayCondition: {
          //   field: "",
          //   operator: "==",
          //   value: "",
          // },
        };
        break;
      case "tel" /* TEL */:
        newField = {
          ...baseProps,
          component: fieldType,
          validation: [
            {
              type: "regex" /* REGEX */,
              message: "Please enter a valid phone number",
              value: "^[0-9]{10}$",
              required: true
            }
          ]
        };
        break;
      case "email" /* EMAIL */:
        newField = {
          ...baseProps,
          component: fieldType,
          validation: [
            {
              type: "email" /* EMAIL */,
              message: "Please enter a valid email address",
              required: true
            }
          ]
        };
        break;
      default:
        newField = { ...baseProps, component: fieldType };
        break;
    }
    setFields((prev) => [
      ...prev.slice(0, index),
      newField,
      ...prev.slice(index)
    ]);
    setSelectedFieldId(newField.id);
  };
  const handleDragOver = (event) => {
    const { source, target, canceled } = event.operation;
    if (canceled || source.type === "sortable") return;
    if (!target || !target.type) {
      setDropIndex(null);
      return;
    }
    if (source?.type === "item" && target?.accept.includes("item") && event.operation?.target?.sortable?.index !== null) {
      const index = event.operation.target.sortable.index;
      setDropIndex(index);
    }
  };
  const handleDragEnd = (event) => {
    const { canceled, source, target } = event.operation;
    if (canceled || !target?.sortable) {
      setDropIndex(null);
      return;
    }
    if (source?.type === "sortable") {
      const newIndex = event.operation.target.sortable.index;
      setFields((prev) => {
        const oldIndex = prev.findIndex((f) => f.id === source.sortable.id);
        const updated = [...prev];
        const [item] = updated.splice(oldIndex, 1);
        updated.splice(newIndex, 0, item);
        return updated;
      });
    }
    if (source?.type === "item" && dropIndex != null) {
      handleAddField(source.data.type, dropIndex);
    }
    setDropIndex(null);
  };
  const handleUpdateField = (updatedField) => {
    setFields(fields.map((f) => f.id === updatedField.id ? updatedField : f));
  };
  const handleDeleteField = (fieldId) => {
    setFields(fields.filter((f) => f.id !== fieldId));
    if (selectedFieldId === fieldId) setSelectedFieldId(null);
  };
  const handleDuplicateField = (fieldId, index) => {
    const fieldToDuplicate = fields.find((f) => f.id === fieldId);
    if (fieldToDuplicate) {
      const newField = {
        ...fieldToDuplicate,
        id: `field_${Date.now()}`,
        fieldName: `${fieldToDuplicate.fieldName || "field"}_copy`
      };
      setFields([...fields.slice(0, index), newField, ...fields.slice(index)]);
    }
  };
  const handleExportJSON = () => {
    const json = JSON.stringify({ vi: fields }, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "form-templates.json";
    a.click();
  };
  const handleUpdateChildField = (updatedChild) => {
    if (!selectedFieldId) return;
    setFields(
      (prev) => prev.map((f) => {
        if (f.id === selectedFieldId && f.component === "group" /* GROUP */) {
          return {
            ...f,
            fields: f.fields.map(
              (cf) => cf.id === updatedChild.id ? updatedChild : cf
            )
          };
        }
        return f;
      })
    );
  };
  return {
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
    handleUpdateChildField
  };
}

// src/builder/components/FormBuilder.tsx
var import_jsx_runtime19 = require("react/jsx-runtime");
function FormBuilder({ initialFields }) {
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
    handleUpdateChildField
  } = useFormBuilder(initialFields);
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_core3.DndContext, { onDragOver: handleDragOver, onDragEnd: handleDragEnd, children: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "form-builder-container", children: [
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("header", { className: "builder-header", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "header-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { title: "Preview", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(FinalFormPreview, { formFields: fields }) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
        "button",
        {
          type: "button",
          className: "header-btn primary",
          title: "Save",
          children: "\u{1F4BE}"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
        "button",
        {
          type: "button",
          className: "header-btn outlined",
          title: "Export JSON",
          onClick: handleExportJSON,
          children: "\u{1F4E5}"
        }
      )
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "builder-content", children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "left-panel", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
        FieldPalette,
        {
          onAddField: (type) => handleAddField(type, fields.length)
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "canvas-area", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
        FormCanvas,
        {
          fields,
          setFields,
          selectedFieldId,
          selectedChildId,
          onSelectField: setSelectedFieldId,
          onSelectChild: setSelectedChildId,
          onDeleteField: handleDeleteField,
          onDuplicateField: handleDuplicateField,
          onUpdateGroupField: (id, updated) => setFields(
            (prev) => prev.map((f) => f.id === id ? updated : f)
          )
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "right-panel", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
        PropertiesPanel,
        {
          field: selectedField,
          selectedChildId,
          onSelectChild: setSelectedChildId,
          selectedChildField,
          allFields: fields,
          onUpdateField: handleUpdateField,
          onUpdateChildField: handleUpdateChildField
        }
      ) })
    ] })
  ] }) });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  FinalFormPreview,
  FormBuilder,
  FormComponent,
  FormCondition,
  FormRender,
  ValidationType,
  fieldTypes,
  getAvailableTableChildOptions,
  getAvailableValidationOptions,
  getFormComponentLabel,
  getValidationTypeLabel,
  mapValidationRules,
  maxFileSize,
  normalComponentValues,
  parseCondition
});
//# sourceMappingURL=index.js.map