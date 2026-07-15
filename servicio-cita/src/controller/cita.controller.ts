import { Cita } from "../models/cita.model";

export const obtenerCitas = async()=>{
    
    return await Cita.findAll();
}
export const obtenerCitasId = async(id: number)=>{
    const cita = await Cita.findByPk(id);
    if (!cita){
        throw new Error("Cita no encontrada")
    }
    return cita;
}
export const creaCita = async(data: any)=>{
    const pacienteServiceUrl = process.env.PACIENTE_SERVICE_URL || "http://paciente-service:3001";
    const medicoServiceUrl = process.env.MEDICO_SERVICE_URL || "http://medico-service:3002";

    const resPaciente = await fetch(`${pacienteServiceUrl}/api/paciente/${data.pacienteId}`);
    if (!resPaciente.ok) {
        throw new Error("Paciente no existe")
    }
    const paciente: any = await resPaciente.json();
    if (!paciente) {
        throw new Error("Paciente no existe")
    }

    const resMedico = await fetch(`${medicoServiceUrl}/api/medico/${data.medicoId}`);
    if (!resMedico.ok) {
        throw new Error("Médico no existe")
    }
    const medico: any = await resMedico.json();
    if (!medico) {
        throw new Error("Médico no existe")
    }

    return await Cita.create(data);
}
export const actualizarCita = async(id:number, data:any)=>{
    const cita = await Cita.findByPk(id);
     if (!cita){
        throw new Error("Cita no encontrada")
    }
    await cita.update(data);
    return cita;
}
export const eliminarCita = async(id:number,)=>{
    const cita = await Cita.findByPk(id);
     if (!cita){
        throw new Error("Cita no encontrada")
    }
    await cita.destroy();
    return {mensaje:"Cita eliminada"}
}
