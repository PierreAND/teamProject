import { MarkerStatus } from "./marker-status.model";


export interface MapSettings {
    opacity: number;
    currentLayer: string;
    searchQuery: string;
    hasDepartMarker: MarkerStatus;
    hasArrivalMarker: MarkerStatus;
    placeMarkerActive: boolean;
  }
  