import React from "react";

const FormField = ({ label, type = "text", rows = 5, readOnly = false }) => {
  return (
    <div>
      <label className="form-label">{label}</label>
      {type === "textarea" ? (
        <textarea
          className="form-control"
          rows={rows}
          readOnly={readOnly}
        ></textarea>
      ) : (
        <input type={type} className="form-control" readOnly={readOnly} />
      )}
    </div>
  );
};

export default FormField;
