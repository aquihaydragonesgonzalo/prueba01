
export interface Segment {
  id: string;
  name: string;
  durationMin: number;
  durationSec: number;
  speed: number;
  incline: number;
}

export interface Activity {
  name: string;
  segments: Segment[];
}
