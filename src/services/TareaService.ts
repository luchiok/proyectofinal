import type { Tarea } from '../models/Tarea'

const STORAGE_KEY = 'tareas-centro-computos'

function inicializarDatos(): void {

    if (!localStorage.getItem(STORAGE_KEY)) {

        const tareasIniciales: Tarea[] = [

            {
                id: 1,
                tipo: 'Servidor',
                descripcion: 'Backup servidor SQL',
                fechaCreacion: '08/07/2026',
                fechaCompletado: '',
                estado: 'Pendiente',
                numeroMemo: 'MEMO-001',
                solicitante: 'Hospital Naval',
                email: 'hospital@correo.com',
                telefono: '2932-111111'
            },

            {
                id: 2,
                tipo: 'Router',
                descripcion: 'Configurar Router Cisco',
                fechaCreacion: '08/07/2026',
                fechaCompletado: '',
                estado: 'Pendiente',
                numeroMemo: 'MEMO-002',
                solicitante: 'Administracion',
                email: 'admin@correo.com',
                telefono: '2932-222222'
            },
            {
    id: 3,
    tipo: 'Servidor',
    descripcion: 'Crear maquina virtual Ubuntu Server para laboratorio',
    fechaCreacion: '08/07/2026',
    fechaCompletado: '',
    estado: 'Pendiente',
    numeroMemo: 'MEMO-003',
    solicitante: 'Laboratorio',
    email: 'laboratorio@correo.com',
    telefono: '2932-333333'
},

{
    id: 4,
    tipo: 'Red',
    descripcion: 'Asignar IP estatica a impresora administrativa',
    fechaCreacion: '08/07/2026',
    fechaCompletado: '',
    estado: 'Pendiente',
    numeroMemo: 'MEMO-004',
    solicitante: 'Administracion',
    email: 'administracion@correo.com',
    telefono: '2932-444444'
},

{
    id: 5,
    tipo: 'Servidor',
    descripcion: 'Verificar espacio disponible en servidor de archivos',
    fechaCreacion: '08/07/2026',
    fechaCompletado: '',
    estado: 'Pendiente',
    numeroMemo: 'MEMO-005',
    solicitante: 'Centro de Computos',
    email: 'cdc@correo.com',
    telefono: '2932-555555'
},

{
    id: 6,
    tipo: 'Base de Datos',
    descripcion: 'Chequeo de integridad de base de datos SQL Server',
    fechaCreacion: '08/07/2026',
    fechaCompletado: '',
    estado: 'Pendiente',
    numeroMemo: 'MEMO-006',
    solicitante: 'Sistema de Gestion',
    email: 'sistemas@correo.com',
    telefono: '2932-666666'
},

{
    id: 7,
    tipo: 'Usuario',
    descripcion: 'Crear usuario de dominio para nuevo personal',
    fechaCreacion: '08/07/2026',
    fechaCompletado: '',
    estado: 'Pendiente',
    numeroMemo: 'MEMO-007',
    solicitante: 'Recursos Humanos',
    email: 'rrhh@correo.com',
    telefono: '2932-777777'
},

{
    id: 8,
    tipo: 'Router',
    descripcion: 'Actualizar firmware de router principal',
    fechaCreacion: '08/07/2026',
    fechaCompletado: '',
    estado: 'Pendiente',
    numeroMemo: 'MEMO-008',
    solicitante: 'Centro de Computos',
    email: 'cdc@correo.com',
    telefono: '2932-888888'
},

{
    id: 9,
    tipo: 'Virtualizacion',
    descripcion: 'Crear servidor Windows Server 2022 para pruebas',
    fechaCreacion: '08/07/2026',
    fechaCompletado: '',
    estado: 'Pendiente',
    numeroMemo: 'MEMO-009',
    solicitante: 'Laboratorio',
    email: 'lab@correo.com',
    telefono: '2932-999999'
},

{
    id: 10,
    tipo: 'Mantenimiento',
    descripcion: 'Limpieza y verificacion de UPS del centro de datos',
    fechaCreacion: '08/07/2026',
    fechaCompletado: '',
    estado: 'Pendiente',
    numeroMemo: 'MEMO-010',
    solicitante: 'Infraestructura',
    email: 'infraestructura@correo.com',
    telefono: '2932-101010'
}
            

        ]

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(tareasIniciales)
        )
    }
}

inicializarDatos()

export function obtenerTareas(): Tarea[] {

    const datos =
        localStorage.getItem(STORAGE_KEY)

    return datos
        ? JSON.parse(datos)
        : []
}

export function obtenerTareaPorId(
    id: number
): Tarea | undefined {

    return obtenerTareas()
        .find(
            tarea => tarea.id === id
        )
}

export function eliminarTarea(
    id: number
): void {

    const tareas =
        obtenerTareas().filter(
            tarea => tarea.id !== id
        )

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(tareas)
    )
}

export function finalizarTarea(
    id: number
): void {

    const tareas =
        obtenerTareas()

    const tarea =
        tareas.find(
            t => t.id === id
        )

    if (tarea) {

        tarea.estado =
            'Finalizada'

        tarea.fechaCompletado =
            new Date()
                .toLocaleDateString()
    }

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(tareas)
    )
}

export function buscarTareas(
    texto: string
): Tarea[] {

    return obtenerTareas().filter(
        tarea =>
            tarea.tipo
                .toLowerCase()
                .includes(
                    texto.toLowerCase()
                )
            ||
            tarea.descripcion
                .toLowerCase()
                .includes(
                    texto.toLowerCase()
                )
    )
}

export function agregarTarea(
    tarea: Tarea
): void {

    const tareas = obtenerTareas()

    tareas.push(tarea)

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(tareas)
    )
}