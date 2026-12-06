declare module "circular-natal-horoscope-js" {
  export class Origin {
    constructor(config: {
      year: number;
      month: number;
      date: number;
      hour: number;
      minute: number;
      latitude: number;
      longitude: number;
    });
  }

  interface SignInfo {
    key: string;
    label: string;
    zodiac: string;
  }

  interface EclipticPosition {
    DecimalDegrees: number;
    ArcDegreesFormatted: string;
    ArcDegreesFormatted30: string;
  }

  interface ChartPosition {
    Ecliptic: EclipticPosition;
    Horizon: EclipticPosition;
  }

  interface BodyInfo {
    key: string;
    label: string;
    Sign: SignInfo;
    ChartPosition: ChartPosition;
    House?: { id: number; label: string } | null;
    isRetrograde?: boolean;
  }

  interface HouseInfo {
    id: number;
    Sign: SignInfo;
    ChartPosition: {
      StartPosition: ChartPosition;
      EndPosition: ChartPosition;
    };
  }

  interface AspectInfo {
    point1Key: string;
    point2Key: string;
    aspectKey: string;
    label: string;
    orb: number;
  }

  export class Horoscope {
    constructor(config: {
      origin: Origin;
      houseSystem: string;
      zodiac: string;
      aspectPoints: string[];
      aspectWithPoints: string[];
      aspectTypes: string[];
      customOrbs: Record<string, number>;
    });
    CelestialBodies: Record<string, BodyInfo>;
    Ascendant: BodyInfo;
    Midheaven: BodyInfo;
    Houses: HouseInfo[];
    Aspects: {
      all: AspectInfo[];
      types: Record<string, AspectInfo[]>;
      points: Record<string, AspectInfo[]>;
    };
  }
}
