import "bootstrap/dist/css/bootstrap.min.css";
import FormField from "./component/FormField";

const formFields = [
  { label: "Name", type: "text", gridRow: 1, gridColumn: 1 },
  { label: "Source", type: "text", gridRow: 1, gridColumn: 2 },
  { label: "Currency", type: "text", gridRow: 1, gridColumn: 3 },
  { label: "Curve ID", type: "text", gridRow: 1, gridColumn: 4 },

  {
    label: "Description",
    type: "textarea",
    gridRow: "2 / span 2",
    gridColumn: 1,
  },

  { label: "Curve Units", type: "text", gridRow: 2, gridColumn: 2 },
  { label: "Holiday Exchange", type: "text", gridRow: 2, gridColumn: 3 },
  { label: "Country", type: "text", gridRow: 2, gridColumn: 4 },

  { label: "Rate Quote", type: "text", gridRow: 3, gridColumn: 2 },
  { label: "Day Basis", type: "text", gridRow: 3, gridColumn: 3 },
  { label: "Business Day Adjustment", type: "text", gridRow: 3, gridColumn: 4 },

  { label: "Reference Security", type: "text", gridRow: 4, gridColumn: 1 },
  { label: "Pay Frequency", type: "text", gridRow: 4, gridColumn: 2 },
  { label: "Forward Rate Intp", type: "text", gridRow: 4, gridColumn: 3 },
  { label: "Src Curve ID", type: "text", gridRow: 4, gridColumn: 4 },

  { label: "Boot Strap", type: "text", gridRow: 5, gridColumn: 1 },
  {
    label: "Last Updated",
    type: "text",
    gridRow: 5,
    gridColumn: 2,
    readOnly: true,
  },
  {
    label: "Last Updated By",
    type: "text",
    gridRow: 5,
    gridColumn: 3,
    readOnly: true,
  },
];

const App = () => {
  return (
    <div className="container bg-dark text-white p-4 rounded">
      <h4 className="mb-4">Form Layout with Description Row Span</h4>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gridAutoRows: "auto",
          gap: "1rem",
        }}
      >
        {formFields.map(
          ({ label, type, gridRow, gridColumn, readOnly }, idx) => (
            <div
              key={idx}
              style={{
                gridRow: gridRow,
                gridColumn: gridColumn,
              }}
            >
              <FormField label={label} type={type} readOnly={readOnly} />
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default App;
