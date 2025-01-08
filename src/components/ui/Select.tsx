import { Fragment } from 'react';
import { Listbox } from '@headlessui/react';
import { ChevronDown } from 'lucide-react';

interface Option {
  value: string;
  label: string;
  color?: string;
}

interface SelectProps {
  label?: string;
  value: string;
  onChange: ((value: string) => void) | ((e: React.ChangeEvent<HTMLSelectElement>) => void);
  options: Option[];
  required?: boolean;
  error?: string;
}

export function Select({ 
  label, 
  value, 
  onChange, 
  options, 
  required, 
  error 
}: SelectProps) {
  const handleChange = (selectedValue: string) => {
    if (typeof onChange === 'function') {
      // Check if it's an event handler or direct value handler
      if (onChange.length === 1) {
        (onChange as (value: string) => void)(selectedValue);
      } else {
        const event = { target: { value: selectedValue } } as React.ChangeEvent<HTMLSelectElement>;
        (onChange as (e: React.ChangeEvent<HTMLSelectElement>) => void)(event);
      }
    }
  };

  const selectedOption = options.find(opt => opt.value === value);

  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <Listbox value={value} onChange={handleChange}>
        <div className="relative">
          <Listbox.Button className={`
            relative w-full py-2 pl-3 pr-10 text-left bg-white border rounded-md
            focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500
            ${error ? 'border-red-300' : 'border-gray-300'}
          `}>
            <span className={`block truncate ${selectedOption?.color}`}>
              {selectedOption?.label || 'Select an option'}
            </span>
            <span className="absolute inset-y-0 right-0 flex items-center pr-2">
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </span>
          </Listbox.Button>
          <Listbox.Options className="absolute z-10 w-full py-1 mt-1 bg-white rounded-md shadow-lg max-h-60 ring-1 ring-black ring-opacity-5 focus:outline-none">
            {options.map((option) => (
              <Listbox.Option
                key={option.value}
                value={option.value}
                as={Fragment}
              >
                {({ active, selected }) => (
                  <li className={`
                    ${active ? 'bg-indigo-50 text-indigo-900' : 'text-gray-900'}
                    ${option.color || ''}
                    cursor-pointer select-none relative py-2 pl-3 pr-9
                  `}>
                    {option.label}
                  </li>
                )}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </div>
      </Listbox>
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}