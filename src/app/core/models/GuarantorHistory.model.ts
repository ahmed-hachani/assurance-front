import { UserModel } from './user.model';

export enum StatutRisque {
  FAIBLE = 'FAIBLE',
  MOYEN = 'MOYEN',
  ELEVE = 'ELEVE'
}

export interface GuarantorHistoryModel {
  idHistorique?: number;
  nbrCreditsGarantee?: number;
  amountTotalGarantee?: number;
  amountTotalRembourse?: number;
  scoreCredit?: number;
  statutRisque?: StatutRisque;
  dateLastUpdate?: Date;
  user?: UserModel;
}
