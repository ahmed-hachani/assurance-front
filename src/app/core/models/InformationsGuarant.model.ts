import { UserModel } from './user.model';
import { GuarantExterneModel } from './Guarant-externe.model';
import { TypeGarant } from './type-guarant.enum';

export enum NiveauRisque {
  FAIBLE = 'FAIBLE',
  MOYEN = 'MOYEN',
  ELEVE = 'ELEVE'
}

export enum StatutGarant {
  ACTIF = 'ACTIF',
  INACTIF = 'INACTIF',
  SUSPENDU = 'SUSPENDU',
  EN_ATTENTE = 'EN_ATTENTE'
}

export interface InformationsGuarantModel {
  id?: number;
  user?: UserModel;
  guarantExterne?: GuarantExterneModel;
  profession?: string;
  employeur?: string;
  dateDebutEmploi?: Date;
  ancienneteProfessionnelle?: number; 
  secteurActivite?: string;
  revenuMensuelNet?: number;
  autresRevenus?: number;
  chargesMensuelles?: number;
  epargneTotale?: number;
  ratioEndettement?: number;
  scoreCredit?: number;
  estProprietaire?: boolean;
  valeurPatrimoine?: number;
  creditImmobilierRestant?: number;
  nombreIncidentsPaiement?: number;
  ancienneteRelationBancaire?: number; 
  comptePrincipalCheznous?: boolean;
  nombreGarantiesActives?: number;
  nombreGarantiesHistorique?: number;
  nombreDefauts?: number;
  dateDernierDefaut?: Date;
  montantTotalGaranti?: number;
  scoreGlobal?: number; 
  niveauRisque?: NiveauRisque;
  dateDerniereEvaluation?: Date;
  statut?: StatutGarant;
  dateCreation?: Date;
  dateModification?: Date;
  revenusMensuels_Guarant?: number;
  chargesMensuelles_Guarant?: number;
  actifsTotaux_Guarant?: number;
  passifsTotaux_Guarant?: number;
  scoreSolvabilite_Guarant?: number;
  ratioCouverture_Guarant?: number;
  dateEvaluationSolvabi_Guarant?: Date;
  typeGarant?: TypeGarant;
}
