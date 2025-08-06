import { UserModel } from './user.model';
import { GarantieModel } from './guarantie.model';
import { StatutPaiement } from './StatutPaiement.enum';



export interface GuarantorPaiementModel {
  idGuarantorPaiement?: number;
  garantie?: GarantieModel;
  user?: UserModel;
  montant?: number;
  datePaiement?: Date;
  statutPaiement?: StatutPaiement;
  methodePaiement?: string;
  description?: string;
}
