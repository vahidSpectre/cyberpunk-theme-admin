export interface Notification {
    id: string;
    type: 'info' | 'warning' | 'new_user';
    message: string;
    timestamp: string;
    read: boolean;
}
