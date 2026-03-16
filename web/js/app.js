const entradaTarea = document.getElementById('taskInput');
const botonAgregar = document.getElementById('addBtn');
const listaTareas = document.getElementById('taskList');

const claveAlmacenamiento = 'todolist.tasks';
let tareas = cargarTareas();

renderizarTareas();

botonAgregar.addEventListener('click', agregarTarea);
entradaTarea.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter') agregarTarea();
});

function agregarTarea() {
    const texto = entradaTarea.value.trim();
    if (!texto) return;

    tareas.push({
        id: Date.now(),
        texto,
        completada: false
    });

    guardarTareas();
    renderizarTareas();

    entradaTarea.value = '';
    entradaTarea.focus();
}

function alternarTarea(idTarea, completada) {
    tareas = tareas.map((tarea) => {
        if (tarea.id === idTarea) {
            return { ...tarea, completada };
        }
        return tarea;
    });

    guardarTareas();
    renderizarTareas();
}

function eliminarTarea(idTarea) {
    tareas = tareas.filter((tarea) => tarea.id !== idTarea);
    guardarTareas();
    renderizarTareas();
}

function renderizarTareas() {
    listaTareas.innerHTML = '';

    tareas.forEach((tarea) => {
        const elementoLista = document.createElement('li');
        if (tarea.completada) elementoLista.classList.add('done');

        const casilla = document.createElement('input');
        casilla.type = 'checkbox';
        casilla.checked = tarea.completada;
        casilla.addEventListener('change', () => alternarTarea(tarea.id, casilla.checked));

        const etiquetaTexto = document.createElement('span');
        etiquetaTexto.textContent = tarea.texto;

        const botonEliminar = document.createElement('button');
        botonEliminar.classList.add('delete-btn');
        botonEliminar.textContent = '✕';
        botonEliminar.addEventListener('click', () => eliminarTarea(tarea.id));

        elementoLista.appendChild(casilla);
        elementoLista.appendChild(etiquetaTexto);
        elementoLista.appendChild(botonEliminar);
        listaTareas.appendChild(elementoLista);
    });
}

function guardarTareas() {
    localStorage.setItem(claveAlmacenamiento, JSON.stringify(tareas));
}

function cargarTareas() {
    const datosCrudos = localStorage.getItem(claveAlmacenamiento);
    if (!datosCrudos) return [];

    try {
        const tareasParseadas = JSON.parse(datosCrudos);
        if (!Array.isArray(tareasParseadas)) return [];

        // Compatibilidad con tareas antiguas guardadas como { text, done }.
        return tareasParseadas.map((tarea) => ({
            id: tarea.id ?? Date.now() + Math.random(),
            texto: tarea.texto ?? tarea.text ?? '',
            completada: tarea.completada ?? tarea.done ?? false
        }));
    } catch (_error) {
        return [];
    }
}
