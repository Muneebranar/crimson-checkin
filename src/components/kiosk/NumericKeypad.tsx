import { Button } from "@/components/ui/button";
import { Delete, X } from "lucide-react";

interface NumericKeypadProps {
  onNumberClick: (num: string) => void;
  onClear: () => void;
  onBackspace: () => void;
}

export const NumericKeypad = ({ onNumberClick, onClear, onBackspace }: NumericKeypadProps) => {
  const numbers = [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    ["Clear", "0", "Back"],
  ];

  return (
    <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
      {numbers.map((row, rowIndex) =>
        row.map((value, colIndex) => {
          if (value === "Clear") {
            return (
              <Button
                key={`${rowIndex}-${colIndex}`}
                variant="destructive"
                size="keypad"
                onClick={onClear}
                className="flex flex-col items-center justify-center text-xs px-1 leading-tight"
              >
                <X className="h-5 w-5 mb-0.5" />
                <span>Clear</span>
              </Button>
            );
          }

          if (value === "Back") {
            return (
              <Button
                key={`${rowIndex}-${colIndex}`}
                variant="secondary"
                size="keypad"
                onClick={onBackspace}
                className="flex items-center justify-center"
              >
                <Delete className="h-6 w-6" />
              </Button>
            );
          }

          return (
            <Button
              key={`${rowIndex}-${colIndex}`}
              variant="keypad"
              size="keypad"
              onClick={() => onNumberClick(value)}
              className="text-lg font-bold"
            >
              {value}
            </Button>
          );
        })
      )}
    </div>
  );
};
