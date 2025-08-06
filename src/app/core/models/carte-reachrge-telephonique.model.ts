import { OperateurTelephonique } from "./OperateurTelephonique-type.enum";
import { StatutCarte } from "./StatutCarte-type.enum";



export interface CarteRechargeTelephoniqueModel {
  idCarte?: number;
  codeRecharge?: string;
  montant?: number;
  operateur?: OperateurTelephonique;
  dateCreation?: Date;
  dateUtilisation?: Date;
  statut?: StatutCarte;
  acheteur?: any; 
}
