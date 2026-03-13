import {icon, latLng, tileLayer} from 'leaflet';

interface MarkerStatus {
  isPresent: boolean;
  ref: any | null;  // `ref` peut être un `marker` ou `null`
}

interface MapSettings {
  opacity: number;
  currentLayer: string;
  searchQuery: string;
  hasDepartMarker: MarkerStatus;
  hasArrivalMarker: MarkerStatus;
  placeMarkerActive: boolean;
}

const ignPlan = tileLayer('https://wxs.ign.fr/geoportail/wmts?layer=GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2&style=normal&tilematrixset=PM&Service=WMTS&Request=GetTile&Version=1.0.0&Format=image/png&TileMatrix={z}&TileCol={x}&TileRow={y}\n', {opacity: 1});
const ignSatellite = tileLayer('https://wxs.ign.fr/geoportail/wmts?layer=ORTHOIMAGERY.ORTHOPHOTOS&style=normal&tilematrixset=PM&Service=WMTS&Request=GetTile&Version=1.0.0&Format=image/jpeg&TileMatrix={z}&TileCol={x}&TileRow={y}');
const osm = tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 22, attribution: '&copy; OpenStreetMap contributors' });
const ocm = tileLayer('https://{s}.tile.opencyclemap.org/cycle/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '...' });
const ignTopo = tileLayer('https://wxs.ign.fr/geoportail/wmts?layer=GEOGRAPHICALGRIDSYSTEMS.MAPS.SCAN-EXPRESS.STANDARD&style=normal&tilematrixset=PM&Service=WMTS&Request=GetTile&Version=1.0.0&Format=image/png&TileMatrix={z}&TileCol={x}&TileRow={y}\n');

const documentStyle = getComputedStyle(document.documentElement);
const textColor = documentStyle.getPropertyValue('--text-color');
const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary');
const surfaceBorder = documentStyle.getPropertyValue('--surface-border');

export const drawOptions = {
  position: 'topright',
  draw: {
/*    marker: {
      icon: icon({
        iconUrl: '/assets/marker.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41],
        shadowAnchor: [12, 41]
      })
    },*/
    polyline: {
      shapeOptions: {
        color: '#ff7600',
        weight: 5,
      },
    },  // Activer le dessin de polylignes
    circle: false,
    rectangle: false
  },
};

export const mapOptions = {
  layers: [
    tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; OpenStreetMap contributors' })
  ],
  zoom: 5,
  center: latLng(46.879966, -121.726909)
};

export const layersControlOptions = {
  baseLayers: {
    'Open Street Map': osm,
    'IGN Satellite': ignSatellite,
  },
  overlays: {
    'IGN Plan': ignPlan,
  }
};

export const options = {
  maintainAspectRatio: false,
  aspectRatio: 1,
  plugins: {
    legend: {
      labels: {
        color: textColor
      }
    }
  },
  scales: {
    x: {
      ticks: {
        color: textColorSecondary
      },
      grid: {
        color: surfaceBorder,
        drawBorder: false
      }
    },
    y: {
      ticks: {
        stepSize: 100,
        color: textColorSecondary
      },
      grid: {
        color: surfaceBorder,
        drawBorder: false
      }
    }
  }
};

export const mapSettings: MapSettings = {
  opacity: 1,
  currentLayer: 'IGN Plan',
  searchQuery: '',
  hasDepartMarker: {
    isPresent: false,
    ref: null
  },
  hasArrivalMarker: {
    isPresent: false,
    ref: null
  },
  placeMarkerActive: false
};
