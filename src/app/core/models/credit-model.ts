import { StatutCredit } from './statut-credit.enum';
import { TypeDemandeur } from './TypeDemandeur.enum';
import { UserModel } from './user.model';





export interface CreditModel {
  id?: number;
  montant?: number;
  dateDemande?: Date;
  dureeMois?: number;
  tauxInteret?: number;
  montantRestant?: number;
  dernierPaiement?: Date;
  
  garanties?: any[];
  user?: UserModel;
  creditHistories?: any[];
  risqueCredits?: any[];
  remboursements?: any[];
  demandesGarantie?: any[];
  
  dateEcheance?: Date;
  joursRetard?: number;
  statut?: StatutCredit;
  
  typeDemandeur?: TypeDemandeur;
  demandeCredit?: any;
  
  isDemandeurSalarie?: () => boolean;
}
