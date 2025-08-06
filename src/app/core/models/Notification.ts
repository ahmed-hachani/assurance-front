export interface Notification {
    idNotification: number;
    message: string;
    dateSent: Date;
    isRead: boolean;
    user: User;
}

export interface User {
    id: number;
    // Ajoutez d'autres propriétés de l'utilisateur selon vos besoins
} 