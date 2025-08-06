import { UserModel } from './user.model';
import { CreditModel } from './credit-model';
import { GuarantExterneModel } from './Guarant-externe.model';
import { TypeGarant } from './type-guarant.enum';

export interface GarantieModel {
  idGarantie?: number;
  credit?: CreditModel;
  guarantor?: UserModel;
  borrower?: UserModel;
  guarantExterne?: GuarantExterneModel;
  amountGuarantee?: number;
  dateSignature?: Date;
  typeGarant?: TypeGarant;
}
