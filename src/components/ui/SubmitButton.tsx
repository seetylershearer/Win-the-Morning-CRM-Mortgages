import { Button } from './Button';
import { Check } from 'lucide-react';

interface SubmitButtonProps {
  isSubmitted: boolean;
  isSubmitting: boolean;
  onClick: () => void;
  className?: string;
}

export function SubmitButton({ isSubmitted, isSubmitting, onClick, className = '' }: SubmitButtonProps) {
  if (isSubmitted) {
    return (
      <Button
        variant="primary"
        className={`bg-green-600 hover:bg-green-700 ${className}`}
        disabled
      >
        <Check className="w-4 h-4 mr-2" />
        Submitted
      </Button>
    );
  }

  return (
    <Button
      variant="primary"
      onClick={onClick}
      loading={isSubmitting}
      className={className}
    >
      Submit Week
    </Button>
  );
}