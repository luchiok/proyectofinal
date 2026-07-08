import './style.css'

import { ListaTareas } from './components/ListaTareas'
import { DetalleTarea } from './components/DetalleTarea'
import { FormularioTarea } from './components/FormularioTarea'

import type { Tarea } from './models/Tarea'

import {
    obtenerTareas,
    obtenerTareaPorId,
    eliminarTarea,
    finalizarTarea,
    buscarTareas,
    agregarTarea
} from './services/TareaService'

const app = document.querySelector('#app')

function renderizarLista(): void {

    if (!app) return

    app.innerHTML =
        ListaTareas(
            obtenerTareas()
        )

    registrarEventos()
}

function registrarEventos(): void {

    // -------------------------
    // VER TAREA
    // -------------------------

    document
        .querySelectorAll('.btnVer')
        .forEach(
            boton => {

                boton.addEventListener(
                    'click',
                    () => {

                        const id =
                            Number(
                                (
                                    boton as HTMLElement
                                ).dataset.id
                            )

                        const tarea =
                            obtenerTareaPorId(id)

                        if (
                            tarea &&
                            app
                        ) {

                            app.innerHTML =
                                DetalleTarea(
                                    tarea
                                )

                            document
                                .getElementById(
                                    'btnVolver'
                                )
                                ?.addEventListener(
                                    'click',
                                    renderizarLista
                                )
                        }
                    }
                )
            }
        )

    // -------------------------
    // ELIMINAR
    // -------------------------

    document
        .querySelectorAll('.btnEliminar')
        .forEach(
            boton => {

                boton.addEventListener(
                    'click',
                    () => {

                        const id =
                            Number(
                                (
                                    boton as HTMLElement
                                ).dataset.id
                            )

                        const confirmar =
                            confirm(
                                '¿Desea eliminar la tarea?'
                            )

                        if (
                            confirmar
                        ) {

                            eliminarTarea(id)

                            renderizarLista()
                        }
                    }
                )
            }
        )

    // -------------------------
    // FINALIZAR
    // -------------------------

    document
        .querySelectorAll('.btnFinalizar')
        .forEach(
            boton => {

                boton.addEventListener(
                    'click',
                    () => {

                        const id =
                            Number(
                                (
                                    boton as HTMLElement
                                ).dataset.id
                            )

                        finalizarTarea(id)

                        renderizarLista()
                    }
                )
            }
        )

    // -------------------------
    // BUSCAR
    // -------------------------

    document
        .getElementById(
            'btnBuscar'
        )
        ?.addEventListener(
            'click',
            () => {

                const texto =
                    (
                        document.getElementById(
                            'buscar'
                        ) as HTMLInputElement
                    ).value

                if (
                    app
                ) {

                    app.innerHTML =
                        ListaTareas(
                            buscarTareas(
                                texto
                            )
                        )

                    registrarEventos()
                }
            }
        )

    // -------------------------
    // NUEVA TAREA
    // -------------------------

    document
        .getElementById(
            'btnNuevaTarea'
        )
        ?.addEventListener(
            'click',
            () => {

                if (
                    app
                ) {

                    app.innerHTML =
                        FormularioTarea()

                    registrarEventosFormulario()
                }
            }
        )
}

function registrarEventosFormulario(): void {

    // -------------------------
    // CANCELAR
    // -------------------------

    document
        .getElementById(
            'btnCancelar'
        )
        ?.addEventListener(
            'click',
            () => {

                renderizarLista()
            }
        )

    // -------------------------
    // CONFIRMAR
    // -------------------------

    document
        .getElementById(
            'btnConfirmar'
        )
        ?.addEventListener(
            'click',
            () => {

                const nuevaTarea: Tarea = {

                    id:
                        Date.now(),

                    tipo:
                        (
                            document.getElementById(
                                'tipo'
                            ) as HTMLInputElement
                        ).value,

                    descripcion:
                        (
                            document.getElementById(
                                'descripcion'
                            ) as HTMLTextAreaElement
                        ).value,

                    fechaCreacion:
                        new Date()
                            .toLocaleDateString(),

                    fechaCompletado:
                        '',

                    estado:
                        'Pendiente',

                    numeroMemo:
                        (
                            document.getElementById(
                                'memo'
                            ) as HTMLInputElement
                        ).value,

                    solicitante:
                        (
                            document.getElementById(
                                'solicitante'
                            ) as HTMLInputElement
                        ).value,

                    email:
                        (
                            document.getElementById(
                                'email'
                            ) as HTMLInputElement
                        ).value,

                    telefono:
                        (
                            document.getElementById(
                                'telefono'
                            ) as HTMLInputElement
                        ).value
                }

                // -------------------------
                // VALIDAR CAMPOS VACIOS
                // -------------------------

                if (

                    nuevaTarea.tipo.trim() === '' ||

                    nuevaTarea.descripcion.trim() === ''

                ) {

                    alert(
                        'Debe completar Tipo y Descripción.'
                    )

                    return
                }

                // -------------------------
                // VALIDAR DUPLICADOS
                // -------------------------

                const existe =
                    obtenerTareas()
                        .some(
                            tarea =>

                                tarea.descripcion
                                    .toLowerCase()

                                ===

                                nuevaTarea.descripcion
                                    .toLowerCase()
                        )

                if (
                    existe
                ) {

                    alert(
                        'Ya existe una tarea con esa descripción.'
                    )

                    return
                }

                agregarTarea(
                    nuevaTarea
                )

                renderizarLista()
            }
        )
}

renderizarLista()