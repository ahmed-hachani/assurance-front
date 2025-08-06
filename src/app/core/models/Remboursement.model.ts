import { CreditModel } from './credit-model';
import { StatusRemboursement } from './StatusRemboursement.enum';



export interface RemboursementModel {
  idRemboursement?: number;
  montantPaye?: number;
  dateRemboursement?: Date;
  status?: StatusRemboursement;
  reference?: string;
  methodePaiement?: string;
  credit?: CreditModel;
  score?: number;
}
