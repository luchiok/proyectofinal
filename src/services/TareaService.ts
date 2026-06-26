import type { Tarea } from '../models/Tarea'

const tareas: Tarea[] = [

    {

        id: 1,

        tipo: 'Servidor',

        descripcion: 'Backup del servidor SQL',

        fechaCreacion: '10/07/2026',

        fechaCompletado: '',

        numeroMemo: 'MEMO-001',

        solicitante: 'Hospital Naval',

        email: 'hnpb02@hnpb.com',

        telefono: '2932-111111'

    },

    {

        id: 2,

        tipo: 'Router',

        descripcion: 'Configurar Router Cisco',

        fechaCreacion: '11/07/2026',

        fechaCompletado: '',

        numeroMemo: 'MEMO-002',

        solicitante: 'Administración',

        email: 'hnpb01@hnpb.com',

        telefono: '2932-222222'

    }

]

export function obtenerTareas(): Tarea[] {

    return tareas

}