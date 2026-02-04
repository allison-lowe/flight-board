export interface Flight {
  id: number;
  number: string;
  origin: string;
  destination: string;
  status: 'On Time' | 'Delayed' | 'Cancelled';
}
