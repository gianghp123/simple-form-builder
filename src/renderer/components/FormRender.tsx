import { FormField } from "../../schema/field-types";
import { DynamicFormItem } from "./DynamicFormItem";
import { FormProvider, useFormContext } from "../FormContext";
import "./FormRender.css";

interface FinalFormPreviewProps {
  formFields: FormField[];
  onFinish: (values: any) => void;
  onValuesChange?: (changedValues: any, allValues: any) => void;
  initialValues?: any;
}

const InnerForm = ({
  formFields,
  onFinish,
}: {
  formFields: FormField[];
  onFinish: (values: any) => void;
}) => {
  const { submitShape } = useFormContext();

  return (
    <form className="simple-form" onSubmit={submitShape(onFinish)}>
      {formFields.map((field, index) => (
        <DynamicFormItem
          field={field}
          key={`${field.id}-${index}`}
        />
      ))}
      <div className="form-item" style={{ marginTop: 24 }}>
        <button type="submit" className="btn-primary btn-submit-large">
          Submit
        </button>
      </div>
    </form>
  );
};

export const FormRender = ({
  formFields,
  onFinish,
  onValuesChange,
  initialValues
}: FinalFormPreviewProps) => {
  return (
    <FormProvider initialValues={initialValues} onValuesChange={onValuesChange}>
      <InnerForm formFields={formFields} onFinish={onFinish} />
    </FormProvider>
  );
};
