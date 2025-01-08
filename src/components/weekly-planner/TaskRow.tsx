import { Checkbox } from '../ui/Checkbox';

interface TaskRowProps {
  value: string;
  completed: boolean;
  onChange: (value: string) => void;
  onToggle: () => void;
}

export function TaskRow({ value, completed, onChange, onToggle }: TaskRowProps) {
  return (
    <div className="flex items-center space-x-2">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`flex-1 p-2 border rounded-md focus:ring-1 focus:ring-brightBlue ${
          completed ? 'line-through text-warmGray' : ''
        }`}
        placeholder="Add task..."
      />
      <Checkbox checked={completed} onChange={onToggle} />
    </div>
  );
}