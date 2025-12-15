import "./ActionButtons.css";

interface ActionButtonsProps {
  onDuplicate: (id: string, index: number) => void;
  onDelete: (id: string) => void;
  field: any;
  index: number;
}

export const ActionButtons = ({
  onDuplicate,
  onDelete,
  field,
  index,
}: ActionButtonsProps) => {
  return (
    <div className="action-buttons">
      <button
        type="button"
        className="action-btn"
        title="Duplicate"
        onClick={(e) => {
          e.stopPropagation();
          onDuplicate(field.id, index);
        }}
      >
        📄
      </button>
      <button
        type="button"
        className="action-btn danger"
        title="Delete"
        onClick={(e) => {
          e.stopPropagation();
          onDelete(field.id);
        }}
      >
        🗑️
      </button>
    </div>
  );
};
