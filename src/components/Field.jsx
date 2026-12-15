export function Field({ label, icon: Icon, value, onChange, min, max, step = "any", suffix, error, hint }) {
   return (
      <div className="field">
         <div className="field-heading">
            <label>{label}</label>
            {hint && <span className="hint">{hint}</span>}
         </div>
         <div className={`input-wrap ${error ? "has-error" : ""}`}>
            <Icon size={18} aria-hidden="true" />
            <input
               type="number"
               inputMode="decimal"
               value={value}
               min={min}
               max={max}
               step={step}
               onChange={(event) => onChange(event.target.value)}
               aria-label={label}
               aria-invalid={Boolean(error)}
            />
            {suffix && <span className="suffix">{suffix}</span>}
         </div>
         {error ? <p className="error">{error}</p> : <p className="hint below">{hint}</p>}
      </div>
   );
}
