import { LogoIcon } from '../icons/LogoIcon';

interface CheckboxProps {
  checked: boolean;
  onChange: () => void;
}

export function Checkbox({ checked, onChange }: CheckboxProps) {
  return (
    <button 
      onClick={onChange}
      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
        checked 
          ? 'border-brightBlue bg-brightBlue text-white scale-105' 
          : 'border-eggshellGray hover:border-brightBlue'
      }`}
    >
      {checked && (
        <LogoIcon className="w-4 h-4 animate-appear" />
      )}
    </button>
  );
}