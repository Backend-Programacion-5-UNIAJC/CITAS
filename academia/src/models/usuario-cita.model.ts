export type RoleCita = 'ADMIN' | 'DOCTOR' | 'PACIENTE';
export interface AuthUsuarioCita { id: number; role: RoleCita; }
export interface RegisterUsuarioCitaInput {
  name: string;
  email: string;
  password: string;
  phone: string;
}
export interface RegisterDoctorInput {
  name: string;
  email: string;
  password: string;
  especialidadId: number;
}
