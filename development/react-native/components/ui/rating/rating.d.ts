export interface RatingProps {
  rate?: number;
  label?: string;
  onChange?: (rate: number) => void;
}