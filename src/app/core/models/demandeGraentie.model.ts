import { UserModel } from './user.model';
import { CreditModel } from './credit-model';
import { TypeGarant } from './type-guarant.enum';
import { StatutDemande } from './statutDemande.enum';
import { GuarantExterneModel } from './Guarant-externe.model';



export interface DemandeGarantieModel {
  idDemande?: number;
  borrower?: UserModel;
  guarantor?: UserModel;
  credit?: CreditModel;
  montantDemande?: number;
  dateDemande?: Date;
  dateVerificationAdmin?: Date;
  motifDemande?: string;
  statut?: StatutDemande;
  commentaireAdmin?: string;
  guarantExterne?: GuarantExterneModel;
  typeGarantPropose?: TypeGarant;
}
