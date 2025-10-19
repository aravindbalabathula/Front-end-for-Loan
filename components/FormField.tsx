
import React from 'react';
import type { LoanFormData } from '../types';

type Option = string | { label: string; value: string | number };

interface FormFieldProps {
  label: string;
  name: keyof LoanFormData;
  type?: 'text' | 'number';
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  options?: Option[];
  placeholder?: string;
  required?: boolean;
}

const FormField: React.FC<FormFieldProps> = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  options,
  placeholder,
  required = true,
}) => {
  const inputId = `form-field-${name}`;
  const commonClasses =
    'block w-full px-4 py-3 mt-2 text-white bg-slate-800 border-2 border-slate-700 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200';

  return (
    <div>
      <label htmlFor={inputId} className="text-slate-300 font-medium">
        {label}
      </label>
      {options ? (
        <select
          id={inputId}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          className={`${commonClasses} appearance-none`}
        >
          <option value="" disabled>
            Select an option
          </option>
          {options.map((option, index) => {
            if (typeof option === 'string') {
              return (
                <option key={`${name}-${option}`} value={option}>
                  {option}
                </option>
              );
            }
            return (
              <option key={`${name}-${option.value}`} value={option.value}>
                {option.label}
              </option>
            );
          })}
        </select>
      ) : (
        <input
          id={inputId}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={commonClasses}
        />
      )}
    </div>
  );
};

export default FormField;
