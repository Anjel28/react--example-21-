import React, { ChangeEvent, forwardRef } from "react";

interface InputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

const TextInput = forwardRef<HTMLInputElement, InputProps>(
  ({ label, value, onChange }, ref) => {
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      onChange(e.target.value);
    };

    return (
      <div>
        <label>{label}</label>
        <input type="text" ref={ref} value={value} onChange={handleChange} />
      </div>
    );
  }
);

export default TextInput;
