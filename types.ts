
export interface ForensicAnalysis {
  id: string;
  timestamp: number;
  evidenceDescription: string;
  identifiedCrime: string;
  keyConcept: string;
  forensicStrategy: {
    phase: string;
    steps: string[];
  }[];
  isError?: boolean;
}

export enum CrimeType {
  CYBERSTALKING = 'Cyberstalking',
  DOS_DDOS = 'DoS/DDoS',
  FRAUD = 'Fraud',
  IDENTITY_THEFT = 'Identity Theft',
  LOGIC_BOMB = 'Logic Bomb',
  RAINBOW_TABLE = 'Rainbow Table',
  THREE_WAY_HANDSHAKE = 'Three-way handshake',
  VIRUS = 'Virus',
  QUIC_SESSION = 'QUIC Session',
  OTHER = 'Other/Unknown'
}
