import { supabase } from "./supabase.js";

const seccionInicio = document.getElementById("seccion-inicio");
const seccionMascotas = document.getElementById("seccion-mascotas"); // Nueva
const seccionConfig = document.getElementById("seccion-configuracion");

const cuerpoTabla = document.getElementById("cuerpoTablaCitas");
const listaEditar = document.getElementById("lista-editar");

function mostrarSeccion(seccion) {
    seccionInicio.style.display = "none";
    seccionMascotas.style.display = "none";
    seccionConfig.style.display = "none";

    if (seccion === 'inicio') {
        seccionInicio.style.display = "flex"; //Para centrar el formulario
    } 
    else if (seccion === 'mascotas') {
        seccionMascotas.style.display = "block";
        consultarCitas(); //Cargar la tabla automaticamente
    } 
    else if (seccion === 'config') {
        seccionConfig.style.display = "block";
        prepararConfiguracion(); //Cargar lista de edicion automaticamente
    }
}

//Funcion para consultar citas 
async function consultarCitas() {
    const { data, error } = await supabase
        .from('citas')
        .select('*')
        .order('id', { ascending: false });

    if (error) {
        console.error("Error al traer datos:", error);
        return;
    }

    cuerpoTabla.innerHTML = "";
    data.forEach(cita => {
        cuerpoTabla.innerHTML += `
            <tr>
                <td class="fw-bold">${cita.dueño}</td>
                <td><i class="fas fa-paw text-primary"></i> ${cita.mascota}</td>
                <td>${cita.fecha}</td>
                <td><span class="badge bg-info text-dark">${cita.tipo_consulta}</span></td>
                <td class="text-muted small">${cita.servicios || 'N/A'}</td>
            </tr>`;
    });
}

//Funcion para guardar 
async function guardarCita() {
    const d = document.getElementById("txtDueño").value;
    const m = document.getElementById("txtMascota").value;
    const f = document.getElementById("txtFecha").value;

    if (!d || !m || !f) {
        Swal.fire("Error", "Por favor completa los campos principales", "error");
        return;
    }

    const { error } = await supabase.from('citas').insert([{
        dueño: d, mascota: m, fecha: f,
        tipo_consulta: document.getElementById("selTipo").value,
        servicios: document.getElementById("txtServicios").value
    }]);

    if (!error) {
        Swal.fire("¡Listo!", "Cita agendada correctamente", "success");
        mostrarSeccion('mascotas');
    }
}

//Configuracion
async function prepararConfiguracion() {
    const { data } = await supabase.from('citas').select('*');
    listaEditar.innerHTML = "";
    data.forEach(cita => {
        listaEditar.innerHTML += `
            <div class="list-group-item d-flex justify-content-between align-items-center">
                <div><strong>${cita.mascota}</strong> - ${cita.fecha}</div>
                <button class="btn btn-sm btn-warning" onclick="editarCita('${cita.id}', '${cita.fecha}')">
                    Editar
                </button>
            </div>`;
    });
}

window.editarCita = async function(id, fechaActual) {
    const { value: nuevaFecha } = await Swal.fire({
        title: 'Actualizar Fecha',
        input: 'date',
        inputValue: fechaActual,
        showCancelButton: true
    });

    if (nuevaFecha) {
        await supabase.from('citas').update({ fecha: nuevaFecha }).eq('id', id);
        Swal.fire("Éxito", "Cita actualizada", "success");
        prepararConfiguracion();
    }
}
document.getElementById("nav-inicio").addEventListener("click", () => mostrarSeccion('inicio'));
document.getElementById("nav-mascotas").addEventListener("click", () => mostrarSeccion('mascotas'));
document.getElementById("nav-config").addEventListener("click", () => mostrarSeccion('config'));
document.getElementById("btnConfirmar").addEventListener("click", guardarCita);
document.getElementById("btnConsultar").addEventListener("click", consultarCitas);

//Carga inicial
window.onload = () => mostrarSeccion('inicio');