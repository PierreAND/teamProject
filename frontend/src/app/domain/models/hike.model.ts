export interface GeoJSONPath {
  type: string;
  bbox: number[];
  features: Feature[];
}

export interface Feature {
  bbox: number[];
  type: string;
  properties: {
    segments: Segment[];
  };
  geometry: {
    coordinates: number[][];
    type: string;
  };
}

export interface Segment {
  distance: number;
  duration: number;
  steps: Step[];
}

export interface Step {
  distance: number;
  duration: number;
  type: number;
  instruction: string;
  name: string;
  way_points: number[];
}

export interface Hike {
  id: number;
  title: string;
  description: string;
  distance: number;
  elevation: number;
  localisation: string;
  path: pathData | null;
  createdAt?: Date;
  updatedAt?: Date;
  imageUrl?: string;
}

export interface pathData extends Hike {
  path: any;
  chart: { lastPointDistance: number, lastPointElevation: number }[];
}

export class HikeUtils {
  static calculateDifficulty(distance: number, elevation: number): string {
    const elevationFactor = elevation / 1000;
    const difficultyScore = distance  + elevationFactor;
    console.log(difficultyScore)

    if (difficultyScore < 5000) {
      return "Easy";
    } else if (difficultyScore >= 5000 && difficultyScore < 10000) {
      return "Medium";
    } else {
      return "Hard";
    }
  }

}

export class HikeValidator {
  static validate(hike: Hike): boolean {
    return (
      hike.distance >= 0 &&
      hike.elevation >= 0 &&
      hike.title.length > 0 &&
      hike.title.length <= 100 &&
      hike.description.length <= 1000
    );
  }
}
