export interface INotificacion {
    titulo: string;
    descripcion: string;
    tipo: 'info' | 'advertencia' | 'error' | 'exito';
}