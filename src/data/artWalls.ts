export type StreamFieldArtVariant = {
  id: string;
  kind: "stream-field";
  settings: {
    streamCount: number;
    trailFade: number;
    speed: number;
    highlightFrequency: number;
    interactionStrength: number;
    variationChangeInterval: number;
  };
};

export type LatticeFieldArtVariant = {
  id: string;
  kind: "lattice-field";
  settings: {
    columns: number;
    rows: number;
    waveAmplitude: number;
    pulseSpeed: number;
    pulseLength: number;
    accentFrequency: number;
    interactionStrength: number;
    variationChangeInterval: number;
  };
};

export type ArtVariant =
  | StreamFieldArtVariant
  | LatticeFieldArtVariant;

export const nowArtVariants: ArtVariant[] = [
  {
    id: "now-shear-ribbons",
    kind: "stream-field",
    settings: {
      streamCount: 210,
      trailFade: 0.05,
      speed: 1.12,
      highlightFrequency: 0.32,
      interactionStrength: 0.2,
      variationChangeInterval: 11200,
    },
  },
  {
    id: "now-vortex-ribbons",
    kind: "stream-field",
    settings: {
      streamCount: 238,
      trailFade: 0.042,
      speed: 1.2,
      highlightFrequency: 0.4,
      interactionStrength: 0.26,
      variationChangeInterval: 9800,
    },
  },
];

export const expressionArtVariants: ArtVariant[] = [
  {
    id: "expression-signal-lattice",
    kind: "lattice-field",
    settings: {
      columns: 19,
      rows: 11,
      waveAmplitude: 16,
      pulseSpeed: 0.15,
      pulseLength: 0.14,
      accentFrequency: 0.24,
      interactionStrength: 0.14,
      variationChangeInterval: 10800,
    },
  },
  {
    id: "expression-torsion-grid",
    kind: "lattice-field",
    settings: {
      columns: 23,
      rows: 13,
      waveAmplitude: 22,
      pulseSpeed: 0.2,
      pulseLength: 0.18,
      accentFrequency: 0.31,
      interactionStrength: 0.2,
      variationChangeInterval: 9200,
    },
  },
];

export const podcastArtVariants: ArtVariant[] = [
  {
    id: "podcast-signal-drift",
    kind: "stream-field",
    settings: {
      streamCount: 104,
      trailFade: 0.076,
      speed: 0.84,
      highlightFrequency: 0.18,
      interactionStrength: 0.08,
      variationChangeInterval: 13600,
    },
  },
  {
    id: "podcast-transmission-grid",
    kind: "lattice-field",
    settings: {
      columns: 16,
      rows: 8,
      waveAmplitude: 10,
      pulseSpeed: 0.12,
      pulseLength: 0.16,
      accentFrequency: 0.18,
      interactionStrength: 0.08,
      variationChangeInterval: 14200,
    },
  },
];
