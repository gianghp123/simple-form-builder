import { FormComponent } from "./enums";

// Define the field types mapping
export interface FieldTypeDefinition {
  type: FormComponent;
  label: string;
  icon: string;
  labelVi: string;
}

// Updated field types with proper mapping
export const fieldTypes: FieldTypeDefinition[] = [
  {
    type: FormComponent.TEXT,
    label: "Text Input",
    icon: "FontSizeOutlined",
    labelVi: "Văn bản",
  },
  {
    type: FormComponent.EMAIL,
    label: "Email",
    icon: "MailOutlined",
    labelVi: "Email",
  },
  {
    type: FormComponent.TEL,
    label: "Phone",
    icon: "PhoneOutlined",
    labelVi: "Số điện thoại",
  },
  {
    type: FormComponent.PASSWORD,
    label: "Password",
    icon: "LockOutlined",
    labelVi: "Mật khẩu",
  },
  {
    type: FormComponent.NUMBER,
    label: "Number",
    icon: "FieldBinaryOutlined",
    labelVi: "Số",
  },
  {
    type: FormComponent.TEXTAREA,
    label: "Textarea",
    icon: "AlignLeftOutlined",
    labelVi: "Văn bản dài",
  },
  {
    type: FormComponent.DATE_PICKER,
    label: "Date Picker",
    icon: "CalendarOutlined",
    labelVi: "Chọn ngày",
  },
  {
    type: FormComponent.RADIO,
    label: "Radio Group",
    icon: "CheckCircleOutlined",
    labelVi: "Nút radio",
  },
  {
    type: FormComponent.CHECK_BOX,
    label: "Checkbox Group",
    icon: "CheckSquareOutlined",
    labelVi: "Hộp kiểm",
  },
  {
    type: FormComponent.SELECT,
    label: "Select",
    icon: "DownOutlined",
    labelVi: "Danh sách",
  },
  {
    type: FormComponent.SWITCH,
    label: "Switch",
    icon: "SwapOutlined",
    labelVi: "Công tắc",
  },
  {
    type: FormComponent.FILE,
    label: "File",
    icon: "FileOutlined",
    labelVi: "File",
  },
  {
    type: FormComponent.GROUP,
    label: "Field Group",
    icon: "GroupOutlined",
    labelVi: "Nhóm trường",
  },
  {
    type: FormComponent.DYNAMIC_TABLE,
    label: "Dynamic Table",
    icon: "TableOutlined",
    labelVi: "Bảng động",
  },
];

export const normalComponentValues = new Set<FormComponent>([
  FormComponent.TEXT,
  FormComponent.NUMBER,
  FormComponent.TEXTAREA,
  FormComponent.CHECK_BOX,
  FormComponent.SWITCH,
  FormComponent.RADIO,
  FormComponent.SELECT,
  FormComponent.FILE,
  FormComponent.DATE_PICKER,
]);

export const maxFileSize = 50;
