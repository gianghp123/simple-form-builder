import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';

interface FormContextType {
  values: Record<string, any>;
  setValues: React.Dispatch<React.SetStateAction<Record<string, any>>>;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  handleChange: (name: string, value: any) => void;
  handleBlur: (name: string) => void;
  registerField: (name: string, rules?: any[]) => void;
  submitShape: (onFinish: (values: any) => void) => (e: React.FormEvent) => void;
}

const FormContext = createContext<FormContextType | undefined>(undefined);

export const FormProvider: React.FC<{
  children: ReactNode;
  initialValues?: Record<string, any>;
  onValuesChange?: (changedValues: any, allValues: any) => void;
}> = ({ children, initialValues = {}, onValuesChange }) => {
  const [values, setValues] = useState<Record<string, any>>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [rules, setRules] = useState<Record<string, any[]>>({});

  const registerField = useCallback((name: string, fieldRules?: any[]) => {
    if (fieldRules) {
      setRules((prev) => ({ ...prev, [name]: fieldRules }));
    }
  }, []);

  const handleChange = useCallback((name: string, value: any) => {
    setValues((prev) => {
      const newValues = { ...prev, [name]: value };
      if (onValuesChange) {
        onValuesChange({ [name]: value }, newValues);
      }
      return newValues;
    });
    // Simple validation on change could go here
  }, [onValuesChange]);

  const handleBlur = useCallback((name: string) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    // Validate on blur
  }, []);

  const validate = useCallback(() => {
    const newErrors: Record<string, string> = {};
    let isValid = true;
    
    // Very basic validation logic (extensible)
    Object.keys(rules).forEach((name) => {
      const fieldRules = rules[name];
      const value = values[name];
      
      fieldRules?.forEach((rule) => {
        if (rule.required && !value && value !== 0) {
           newErrors[name] = rule.message || "Required field";
           isValid = false;
        }
        // Add more rule checks (email, pattern, etc.) here
      });
    });

    setErrors(newErrors);
    return isValid;
  }, [rules, values]);

  const submitShape = useCallback((onFinish: (values: any) => void) => (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onFinish(values);
    }
  }, [validate, values]);

  return (
    <FormContext.Provider value={{
      values,
      setValues,
      errors,
      touched,
      handleChange,
      handleBlur,
      registerField,
      submitShape
    }}>
      {children}
    </FormContext.Provider>
  );
};

export const useFormContext = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("useFormContext must be used within a FormProvider");
  }
  return context;
};

export const useWatch = (name: string | undefined) => {
  const context = useContext(FormContext);
  if (!context || !name) return undefined;
  return context.values[name];
};
