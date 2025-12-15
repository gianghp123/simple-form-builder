import { useState } from "react";
import { FormField } from "../../schema/field-types";
import { FormRender } from "../../renderer";
import { JsonSchemaPreview } from "./JsonSchemaPreview";
import "./FinalFormPreview.css";

interface FinalFormPreviewProps {
  formFields: FormField[];
}

export const FinalFormPreview = ({ formFields }: FinalFormPreviewProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [liveValues, setLiveValues] = useState<any>({});
  const [activeTab, setActiveTab] = useState("1");

  const formFieldsString = JSON.stringify(formFields, null, 2);
  const liveValuesString = JSON.stringify(liveValues, null, 2);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const onFinish = (values: any) => {
    console.log("Form Submitted:", values);
    alert("Form submitted! Check console for values.");
    closeModal();
  };

  const handleValuesChange = (changedValues: any, allValues: any) => {
    setLiveValues(allValues);
  };

  return (
    <>
      <button type="button" className="btn-primary" onClick={showModal}>
        👁️ Preview
      </button>

      {isModalOpen && (
        <div className="preview-modal-overlay" onClick={closeModal}>
          <div className="preview-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Form Preview</h3>
              <button className="modal-close-btn" onClick={closeModal}>×</button>
            </div>
            
            <div className="modal-body">
               <div className="preview-tabs">
                  <div className={`preview-tab ${activeTab === '1' ? 'active' : ''}`} onClick={() => setActiveTab('1')}>Form Preview</div>
                  <div className={`preview-tab ${activeTab === '2' ? 'active' : ''}`} onClick={() => setActiveTab('2')}>JSON Schema</div>
                  <div className={`preview-tab ${activeTab === '3' ? 'active' : ''}`} onClick={() => setActiveTab('3')}>Data JSON</div>
               </div>

               {activeTab === '1' && (
                  <FormRender
                    formFields={formFields}
                    onFinish={onFinish}
                    onValuesChange={handleValuesChange}
                    initialValues={liveValues}
                  />
               )}
               {activeTab === '2' && (
                  <JsonSchemaPreview jsonString={formFieldsString} />
               )}
               {activeTab === '3' && (
                  <JsonSchemaPreview jsonString={liveValuesString} />
               )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
