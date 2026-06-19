# Proyecto Final - Gestor de Tareas del Centro de Cómputos

## Descripción General

El proyecto consiste en desarrollar una aplicación web para la gestión y seguimiento de tareas realizadas por el personal del Centro de Cómputos.

Actualmente las tareas se registran de forma manual o dispersa, dificultando el seguimiento de solicitudes, trabajos realizados y estado de avance. La aplicación permitirá centralizar toda la información en un único sistema.

Entre las tareas habituales que podrán registrarse se encuentran:

* Verificación y mantenimiento de servidores físicos.
* Administración de servidores virtuales Windows Server y Linux.
* Configuración de routers y dispositivos de red.
* Asignación de direcciones IP estáticas.
* Creación y administración de usuarios de red.
* Control y mantenimiento de bases de datos.
* Soporte técnico a usuarios.
* Instalación y configuración de servicios informáticos.

El objetivo principal es mantener un historial de tareas, conocer su estado y facilitar el seguimiento de las solicitudes realizadas por distintas áreas.

## Tecnologías

* HTML
* CSS
* TypeScript
* Vite
* LocalStorage / SessionStorage
* Git y GitHub

## Repositorio

https://github.com/luchiok/proyectofinal

## Modelo de Datos

### Entidad Tarea

```text
Tarea {
    id
    tipoTarea
    descripcion
    fechaCreacion
    fechaCompletado
    estado
    numeroMemo
    solicitante
    emailSolicitante
    telefonoSolicitante
}
```

## Funcionalidades Principales

### Gestión de tareas

* Crear tareas.
* Editar tareas.
* Eliminar tareas.
* Marcar tareas como finalizadas.
* Visualizar detalle de una tarea.

### Búsqueda y filtrado

* Buscar tareas por descripción.
* Filtrar por estado.
* Filtrar por tipo de tarea.

### Seguimiento

* Mostrar fecha de creación.
* Mostrar fecha de finalización.
* Mostrar responsable solicitante.
* Mantener historial de tareas registradas.

## Interfaces Previstas

### Pantalla Principal

Mostrará una tabla con todas las tareas registradas.

Campos principales:

* ID
* Fecha de creación
* Tipo de tarea
* Descripción
* Estado

Acciones disponibles:

* Ver
* Editar
* Finalizar
* Eliminar

Además incluirá:

* Barra de búsqueda
* Botón "Nueva tarea"

### Formulario Nueva Tarea

Permitirá registrar una nueva solicitud.

Campos:

* Tipo de tarea
* Descripción
* Número de memo
* Solicitante
* Correo electrónico
* Teléfono

Acciones:

* Confirmar
* Cancelar

