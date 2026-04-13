import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { SUPPORTED_PAIRS } from '../constants';

interface PairSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

export const PairSelector: React.FC<PairSelectorProps> = ({ value, onChange }) => {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest ml-1">
        Select Asset Pair
      </label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full bg-card border-border font-mono">
          <SelectValue placeholder="Select a pair" />
        </SelectTrigger>
        <SelectContent className="bg-card border-border max-h-[300px]">
          {SUPPORTED_PAIRS.map((pair) => (
            <SelectItem key={pair} value={pair} className="font-mono cursor-pointer hover:bg-accent">
              {pair}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
