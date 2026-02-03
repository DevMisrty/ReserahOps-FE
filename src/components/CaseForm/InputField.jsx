import "./CaseForm.css"

const InputField = ({ value ,label, name, required = false, type = "text", placeholder = "", readonly = false, prefix }) => (
    <div className="input-group">
        <label className="label-text">
            {required && <span className="required-star">*</span>}{label}
        </label>
        <div className={prefix ? "input-with-prefix" : ""}>
            {prefix && <span className="input-prefix">{prefix}</span>}
            <input
                type={type}
                readOnly={readonly}
                placeholder={placeholder || (readonly ? "" : `Enter ${label}`)}
                value={value}
                onChange={(e) => updateData({ [name]: e.target.value })}
                className="form-input"
            />
        </div>
    </div>
);

export default InputField;