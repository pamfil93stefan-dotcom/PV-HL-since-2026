
export interface Entity {
  name: string;
  id: string; // CUI/CIF or CNP
  address: string;
  representative: string;
}

export interface HandoverItem {
  id: string;
  description: string;
  quantity: string;
  unit: string;
  condition: string;
}

export interface ProtocolData {
  id: string;
  date: string;
  location: string;
  giver: Entity;
  receiver: Entity;
  items: HandoverItem[];
  photos: string[]; // Base64 strings
  giverSignature: string; // Base64 string
  receiverSignature: string; // Base64 string
  purpose: string;
}

export type AppStep = 'details' | 'items' | 'photos' | 'signatures' | 'preview';
