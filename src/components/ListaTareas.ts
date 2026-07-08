import type { Tarea } from '../models/Tarea'

export function ListaTareas(
    tareas: Tarea[]
): string {

    return `

    <div class="contenedor-principal">

        <h1>Centro de computos</h1>

        <h3>Registro de tareas</h3>

        <div class="barra-superior">

            <input
                type="text"
                id="buscar"
                placeholder="Campo de busqueda"
            >

            <button
                id="btnBuscar"
                class="btn-buscar"
            >
                BUSCAR
            </button>

            <button
                id="btnNuevaTarea"
                class="btn-nueva"
            >
                NUEVA TAREA
            </button>

        </div>

        <h2 class="titulo-lista">
            LISTA DE TAREAS
        </h2>

        <table>

            <thead>

                <tr>

                    <th>ID</th>

                    <th>TIPO</th>

                    <th>DESCRIPCION</th>

                    <th>F. CREACION</th>

                    <th>F. COMPLETADO</th>

                    <th>ESTADO</th>

                    <th>ACCIONES</th>

                </tr>

            </thead>

            <tbody>

                ${
                    tareas.map(
                        tarea => `

                        <tr>

                            <td>
                                ${tarea.id}
                            </td>

                            <td>
                                ${tarea.tipo}
                            </td>

                            <td>
                                ${tarea.descripcion}
                            </td>

                            <td>
                                ${tarea.fechaCreacion}
                            </td>

                            <td>
                                ${
                                    tarea.fechaCompletado ||
                                    '-'
                                }
                            </td>

                            <td>
                                ${tarea.estado}
                            </td>

                            <td>

                                <button
                                    class="btn-ver btnVer"
                                    data-id="${tarea.id}"
                                >
                                    Ver
                                </button>

                                <button
                                    class="btn-finalizar btnFinalizar"
                                    data-id="${tarea.id}"
                                >
                                    Finalizar
                                </button>

                                <button
                                    class="btn-eliminar btnEliminar"
                                    data-id="${tarea.id}"
                                >
                                    Eliminar
                                </button>

                            </td>

                        </tr>

                        `
                    ).join('')
                }

            </tbody>

        </table>

    </div>

    `
}