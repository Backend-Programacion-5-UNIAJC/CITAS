export type EstadoCita = 'PROGRAMADA' | 'CANCELADA' | 'COMPLETADA';
export interface CitaInput { pacienteId: number; doctorId?: number; fechaHora: string; }
export interface UpdateCitaInput { fechaHora?: string; status?: EstadoCita; }
