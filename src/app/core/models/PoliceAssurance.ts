import { ProduitAssurance } from './ProduitAssurance';
import { UserModel } from './user.model';


export interface PoliceAssurance {
  idPoliceAssurance: number;
  nom: string;
  dateDebut: Date | string;
  dateFin: Date | string;
  prime: number;
  franchise: number;
  statut: StatutPoliceAssurance;
  primeAnnuelle: number;
  produitAssurance: ProduitAssurance;
  user: UserModel;
}
export interface PaginatedResponse<T> {
  content: T[];
  pageable: any;
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
  numberOfElements: number;
  empty: boolean;
}

export enum StatutPoliceAssurance {
  ACTIVE = 'ACTIVE',
  EXPIREE = 'EXPIREE',
  SUSPENDUE = 'SUSPENDUE',
EN_ATTENTE="EN_ATTENTE"
}

