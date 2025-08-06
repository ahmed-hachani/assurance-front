import { PoliceAssurance } from './PoliceAssurance';
import { ProduitAssurance } from './ProduitAssurance';


export interface PaiementPoliceAssurance {
  idPaiementPoliceAssurance: number;
  montant: number;
  dateLimite: Date | string;
  datePaiement: Date | string;
  statut: StatutPaiementPoliceAssurance;
  produitAssurance: ProduitAssurance;
}

export enum StatutPaiementPoliceAssurance {
  PAID = 'PAID',
  PENDING = 'PENDING',
  FAILED = 'FAILED'
}




