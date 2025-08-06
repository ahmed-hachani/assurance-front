import { UserModel } from './user.model';

export interface RoleModel {
  id?: number;
  name?: string;
  users?: UserModel[];
  CreatedDate?: Date;
  LastModifiedDate?: Date;
} 