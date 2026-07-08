export function FormularioTarea(): string {

    const fechaActual =
        new Date()
            .toLocaleDateString()

    return `

    <div class="contenedor-formulario">

        <h1>Centro de computos</h1>

        <h3>Registro de tareas</h3>

        <div class="fila-superior">

            <input
                type="text"
                id="id"
                value="Automatico"
                readonly
                class="campo-id"
            >

            <input
                type="text"
                id="tipo"
                placeholder="Tipo de tarea"
                class="campo-tipo"
            >

        </div>

        <textarea
            id="descripcion"
            placeholder="Descripcion de la tarea que se debe realizar"
            class="campo-descripcion"
        ></textarea>

        <div class="fila-fechas">

            <input
                type="text"
                id="fechaCreacion"
                value="${fechaActual}"
                readonly
            >

            <input
                type="text"
                id="fechaCompletado"
                value="Pendiente"
                readonly
            >

            <input
                type="text"
                id="memo"
                placeholder="Numero Memo"
            >

        </div>

        <input
            type="text"
            id="solicitante"
            placeholder="Nombre del solicitante"
            class="campo-completo"
        >

        <div class="fila-contacto">

            <input
                type="email"
                id="email"
                placeholder="Email solicitante"
            >

            <input
                type="text"
                id="telefono"
                placeholder="Telefono solicitante"
            >

        </div>

        <div class="botones-formulario">

    <button
        id="btnCancelar"
        type="button"
        class="btn-cancelar"
    >
        CANCELAR
    </button>

    <button
        id="btnConfirmar"
        type="button"
        class="btn-confirmar"
    >
        CONFIRMAR
    </button>

</div>

        </div>

    </div>

    `
}