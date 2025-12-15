import { DisplayCondition } from "./base-field-interfaces";
import { FormComponent, FormCondition, ValidationType } from "./enums";
import {
  CheckBoxField,
  DynamicTableField,
  FormField,
  NumberField,
  RadioField,
  SelectField,
  SwitchField,
  TextareaField,
  TextField,
} from "./field-types";

// Updated initial form fields using the new types
export const initialFormFields: FormField[] = [
  {
    id: "field_1",
    component: FormComponent.TEXT,
    label: "Họ và tên",
    fieldName: "fullName",
    placeholder: "Nhập họ và tên của bạn",
    validation: [
      { type: ValidationType.REQUIRED, message: "Vui lòng nhập họ và tên" },
      {
        type: ValidationType.MIN_LENGTH,
        value: 2,
        message: "Họ tên phải có ít nhất 2 ký tự",
      },
    ],
  } as TextField,
  {
    id: "field_2",
    component: FormComponent.EMAIL,
    label: "Email",
    fieldName: "email",
    placeholder: "email@example.com",
    validation: [
      { type: ValidationType.REQUIRED, message: "Vui lòng nhập email" },
      { type: ValidationType.EMAIL, message: "Email không hợp lệ" },
    ],
  } as TextField,
  {
    id: "field_3",
    component: FormComponent.TEL,
    label: "Số điện thoại",
    fieldName: "phone",
    placeholder: "0123456789",
    validation: [
      { type: ValidationType.REQUIRED, message: "Vui lòng nhập số điện thoại" },
      {
        type: ValidationType.REGEX,
        value: "^[0-9]{10}$",
        message: "Số điện thoại phải có 10 chữ số",
      },
    ],
  } as TextField,
  {
    id: "field_4",
    component: FormComponent.RADIO,
    label: "Bạn có đang làm việc không?",
    fieldName: "hasJob",
    options: [
      { id: "option_1", label: "Có", value: "yes" },
      { id: "option_2", label: "Không", value: "no" },
    ],
    validation: [
      { type: ValidationType.REQUIRED, message: "Vui lòng chọn một tùy chọn" },
    ],
  } as RadioField,
  {
    id: "field_5",
    component: FormComponent.GROUP,
    label: "Thông tin công việc",
    displayCondition: {
      field: "hasJob",
      operator: FormCondition.EQUAL,
      value: "yes",
    } as DisplayCondition,
    fields: [
      {
        id: "field_5_1",
        component: FormComponent.TEXT,
        label: "Tên công ty",
        fieldName: "companyName",
        validation: [
          {
            type: ValidationType.REQUIRED,
            message: "Vui lòng nhập tên công ty",
          },
        ],
      } as TextField,
      {
        id: "field_5_2",
        component: FormComponent.TEXT,
        label: "Vị trí công việc",
        fieldName: "jobTitle",
        validation: [
          {
            type: ValidationType.REQUIRED,
            message: "Vui lòng nhập vị trí công việc",
          },
        ],
      } as TextField,
      {
        id: "field_5_3",
        component: FormComponent.NUMBER,
        label: "Số năm kinh nghiệm",
        fieldName: "yearsOfExperience",
        validation: [
          {
            type: ValidationType.MIN,
            value: 0,
            message: "Số năm kinh nghiệm không thể âm",
          },
        ],
      } as NumberField,
    ],
  },
  {
    id: "field_6",
    component: FormComponent.SELECT,
    label: "Trình độ học vấn",
    fieldName: "education",
    placeholder: "Chọn trình độ học vấn",
    options: [
      { label: "Trung học phổ thông", value: "highschool" },
      { label: "Cao đẳng", value: "associate" },
      { label: "Đại học", value: "bachelor" },
      { label: "Thạc sĩ", value: "master" },
      { label: "Tiến sĩ", value: "phd" },
    ],
    validation: [
      {
        type: ValidationType.REQUIRED,
        message: "Vui lòng chọn trình độ học vấn",
      },
    ],
  } as SelectField,
  {
    id: "field_7",
    component: FormComponent.CHECK_BOX,
    label: "Kỹ năng",
    fieldName: "skills",
    options: [
      { label: "JavaScript", value: "javascript" },
      { label: "Python", value: "python" },
      { label: "Java", value: "java" },
      { label: "C++", value: "cpp" },
      { label: "React", value: "react" },
      { label: "Node.js", value: "nodejs" },
    ],
  } as CheckBoxField,
  {
    id: "field_8",
    component: FormComponent.TEXTAREA,
    label: "Giới thiệu bản thân",
    fieldName: "bio",
    placeholder: "Viết vài dòng về bản thân bạn...",
    validation: [
      {
        type: ValidationType.MAX_LENGTH,
        value: 500,
        message: "Không được vượt quá 500 ký tự",
      },
    ],
  } as TextareaField,
  {
    id: "field_9",
    component: FormComponent.DYNAMIC_TABLE,
    label: "Dự án đã tham gia",
    fieldName: "projects",
    fields: [
      {
        id: "col_1",
        component: FormComponent.TEXT,
        label: "Tên dự án",
        fieldName: "projectName",
        required: true,
      } as TextField,
      {
        id: "col_2",
        component: FormComponent.TEXTAREA,
        label: "Mô tả",
        fieldName: "description",
      } as TextareaField,
      {
        id: "col_3",
        component: FormComponent.NUMBER,
        label: "Năm",
        fieldName: "year",
      } as NumberField,
    ],
  } as DynamicTableField,
  {
    id: "field_10",
    component: FormComponent.SWITCH,
    label: "Đồng ý nhận thông tin",
    fieldName: "agreeToReceiveInfo",
  } as SwitchField,
];
