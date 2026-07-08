import type { Tarea } from '../models/Tarea'

export function DetalleTarea(
    tarea: Tarea
): string {

    return `

    <h1>Detalle de tarea</h1>

    <p><b>ID:</b> ${tarea.id}</p>
    <p><b>Tipo:</b> ${tarea.tipo}</p>
    <p><b>Descripcion:</b> ${tarea.descripcion}</p>
    <p><b>Fecha Creacion:</b> ${tarea.fechaCreacion}</p>
    <p><b>Fecha Completado:</b> ${tarea.fechaCompletado || '-'}</p>
    <p><b>Estado:</b> ${tarea.estado}</p>
    <p><b>Memo:</b> ${tarea.numeroMemo}</p>
    <p><b>Solicitante:</b> ${tarea.solicitante}</p>
    <p><b>Email:</b> ${tarea.email}</p>
    <p><b>Telefono:</b> ${tarea.telefono}</p>

    <button id="btnVolver">
        Volver
    </button>

    `
}