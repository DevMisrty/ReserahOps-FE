const TextAreaField = ({ value ,label, name, required = false, placeholder = "Autosize height based on content lines" }) => (
    <div className="input-group">
        <label className="label-text">
            {required && <span className="required-star">*</span>}{label}
        </label>
        <textarea
            placeholder={placeholder}
            value={value}
            onChange={(e) => updateData({ [name]: e.target.value })}
            rows={3}
            className="form-textarea"
        />
    </div>
);