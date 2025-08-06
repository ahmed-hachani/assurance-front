import { PaiementPoliceAssurance } from './PaiementPoliceAssurance';
import { PoliceAssurance } from './PoliceAssurance';

export interface ProduitAssurance {
  idProductAssurance: number;
  nomProduct: string;
  description: string;
  typeProduit: TypeProduitAssurance;
  policeAssurances?: PoliceAssurance[]; // Optional as it's @JsonIgnore in Java
  paiementPoliceAssurances?: PaiementPoliceAssurance[]; // Optional as it's @JsonIgnore in Java
}

export enum TypeProduitAssurance {
  SANTE = 'SANTE',
  AUTO = 'AUTO',
  DECES = 'DECES',
  CREDIT = 'CREDIT',
  INVESTISSEMENT = 'INVESTISSEMENT',
  VOYAGE = 'VOYAGE',
  HABITATION = 'HABITATION'
}
