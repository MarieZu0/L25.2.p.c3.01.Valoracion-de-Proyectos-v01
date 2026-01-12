import Cl_mPuntuacion from "./Cl_mPuntuacion.js";
import Cl_vGeneral, { tHTMLElement } from "./tools/Cl_vGeneral.js";
import { opcionFicha } from "./tools/core.tools.js";
export default class Cl_vPuntuacion extends Cl_vGeneral {
    constructor() {
        // La sección se llama "puntuacion" en el HTML; usar el mismo id
        super({ formName: "puntuacion" });
        // Lista de equipos disponibles (CON DATOS DEL ARCHIVO)
        this.equiposDisponibles = [
            "Sistema IoT Ambiental",
            "Plataforma Tutorías IA",
            "App Gestión de Laboratorios",
            "Dashboard Académico Web",
            "Simulador de Redes",
            "Visor de Datos Científicos",
            "Asistente de Escritura Técnica",
            "Sistema de Turnos en Línea",
        ];
        // MAPA DE EQUIPOS ACTUALIZADO
        this.mapaEquipoId = {
            "sistema iot ambiental": "E01",
            "plataforma tutorías ia": "E02",
            "app gestión de laboratorios": "E03",
            "dashboard académico web": "E04",
            "simulador de redes": "E05",
            "visor de datos científicos": "E06",
            "asistente de escritura técnica": "E07",
            "sistema de turnos en línea": "E08"
        };
        // MAPA DE JURADOS FIJO (DEL ARCHIVO PROPORCIONADO)
        this.mapaJuradoIdOriginal = {
            "ana pérez": "J01",
            "luis gómez": "J02",
            "marta ruiz": "J03",
            "carlos soto": "J04",
            "julia león": "J05",
            "pedro díaz": "J06",
            "elena mora": "J07",
            "diego cruz": "J08",
            "rosa vega": "J09",
            "miguel roa": "J10",
            "laura gil": "J11",
            "jorge rey": "J12"
        };
        // los elementos internos también usan el prefijo en minúscula 'puntuacion_...'
        this.formName = "puntuacion";
        this.opcion = null;
        this.Puntuacion = new Cl_mPuntuacion({
            id: 0,
            creadoEl: new Date().toISOString(),
            alias: "",
            Jurado: "",
            equipo: "",
            puntuacionMax: 0,
            observacion: "",
            categoriaJurado: ""
        });
        this.inJurado = this.crearHTMLElement("inJurado", {
            type: tHTMLElement.SELECT,
            onchange: () => {
                // Guardar el valor tal como viene del select (sin convertir a mayúsculas)
                this.Puntuacion.Jurado = this.inJurado.value.trim();
                console.log("🔄 Jurado seleccionado:", this.Puntuacion.Jurado);
                // ✅ CORRECCIÓN: También guardar la categoría del jurado
                this.guardarCategoriaJurado();
                this.refresh();
            },
            refresh: () => (this.inJurado.style.borderColor = this.Puntuacion.JuradoOk ? "" : "red"),
        });
        this.inEquipo = this.crearHTMLElement("inEquipo", {
            type: tHTMLElement.SELECT,
            onchange: () => {
                this.Puntuacion.equipo = this.inEquipo.value.trim();
                console.log("🔄 Equipo seleccionado:", this.Puntuacion.equipo);
                this.refresh();
            },
            refresh: () => (this.inEquipo.style.borderColor = this.Puntuacion.equipo ? "" : "red"),
        });
        this.inPuntuacionMax = this.crearHTMLInputElement("inPuntuacionMax", {
            oninput: () => {
                const valor = this.inPuntuacionMax.valueAsNumber;
                this.Puntuacion.puntuacionMax = isNaN(valor) ? 0 : valor;
                this.inPuntuacionMax.valueAsNumber = this.Puntuacion.puntuacionMax;
                this.refresh();
            },
            refresh: () => (this.inPuntuacionMax.style.borderColor = this.Puntuacion.PuntuacionMaxOk ? "" : "red"),
        });
        this.inPuntuacionMax.disabled = this.opcion === opcionFicha.edit;
        this.inObservacion = this.crearHTMLInputElement("inObservacion", {
            oninput: () => {
                this.Puntuacion.observacion = this.inObservacion.value;
                this.refresh();
            },
            refresh: () => {
                // La observación es opcional, no marcar como error si está vacía
                this.inObservacion.style.borderColor = "";
            },
        });
        this.btAgregar = this.crearHTMLButtonElement("btAgregar", {
            onclick: () => this.AgregarPuntuacion(),
            refresh: () => {
                this.btAgregar.disabled = this.Puntuacion.PuntuacionOk !== true;
                console.log("🔄 Botón agregar disabled:", this.btAgregar.disabled, "PuntuacionOk:", this.Puntuacion.PuntuacionOk);
            },
        });
        this.btCancelar = this.crearHTMLButtonElement("btVolver", {
            onclick: () => this.controlador.activarVista({ vista: "principal" }),
        });
        // Obtener referencia a la tabla de valoraciones CON REFRESH
        this.tbodyValoraciones = this.crearHTMLElement("tablaValoraciones", {
            type: tHTMLElement.CONTAINER,
            refresh: () => this.llenarTablaValoraciones(),
        });
    }
    addPuntuacion() {
        var _a;
        (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.activarVista({
            vista: "puntuacion",
            opcion: opcionFicha.add,
        });
    }
    AgregarPuntuacion() {
        console.log("🎯 VISTA - Iniciando agregar puntuación...");
        console.log("🎯 VISTA - Opción actual:", this.opcion);
        console.log("🎯 VISTA - Datos actuales:", this.Puntuacion.toJSON());
        if (this.opcion === opcionFicha.add) {
            // Validar antes de agregar
            if (!this.Puntuacion.PuntuacionOk) {
                console.log("❌ VISTA - Validación fallida");
                console.log("   - JuradoOk:", this.Puntuacion.JuradoOk);
                console.log("   - Equipo:", this.Puntuacion.equipo);
                console.log("   - PuntuacionMaxOk:", this.Puntuacion.PuntuacionMaxOk);
                alert("Por favor complete todos los campos requeridos correctamente.");
                return;
            }
            console.log("✅ VISTA - Validaciones pasadas, agregando puntuación...");
            // 🚫 VALIDAR DUPLICADO: Un jurado no puede puntuar el mismo equipo más de una vez
            const puntuacionesExistentes = this.controlador.dtPuntuacion;
            const duplicado = puntuacionesExistentes.find(p => p.Jurado === this.Puntuacion.Jurado && p.equipo === this.Puntuacion.equipo);
            if (duplicado) {
                alert(`❌ El jurado "${this.Puntuacion.Jurado}" ya ha puntuado al equipo "${this.Puntuacion.equipo}". Un jurado solo puede puntuar cada equipo una vez.`);
                return;
            }
            console.log("✅ VISTA - Validaciones pasadas, agregando puntuación...");
            this.controlador.addPuntuacion({
                dtPuntuacion: this.Puntuacion.toJSON(),
                callback: (error) => {
                    if (!error) {
                        console.log("✅ VISTA - Puntuación agregada exitosamente");
                        alert("✅ Puntuación agregada exitosamente");
                        // Limpiar inputs después de guardar
                        this.Puntuacion.Jurado = "";
                        this.Puntuacion.equipo = "";
                        this.Puntuacion.puntuacionMax = 0;
                        this.Puntuacion.observacion = "";
                        this.inJurado.value = "";
                        this.inEquipo.value = "";
                        this.inPuntuacionMax.value = "";
                        this.inObservacion.value = "";
                        // 📋 ACTUALIZAR TABLA DE VALORACIONES DESPUÉS DE AGREGAR
                        this.llenarTablaValoraciones();
                        this.refresh();
                    }
                    else {
                        console.log("❌ VISTA - Error al agregar puntuación:", error);
                        alert(`Error: ${error}`);
                    }
                },
            });
        }
        else {
            console.log("⚠️ VISTA - Opción no es 'add', es:", this.opcion);
            alert("Error: No está en modo agregar. Por favor vuelva a intentar.");
        }
    }
    llenarComboJurados() {
        if (!this.controlador) {
            console.warn("⚠️ No hay controlador disponible para cargar jurados");
            return;
        }
        // 1. Obtener la lista de jurados del controlador
        const jurados = this.controlador.dtJurado;
        console.log("🔄 VISTA PUNTUACIÓN - Jurados cargados para combo:", jurados.length);
        // 2. Limpiar opciones anteriores
        this.inJurado.innerHTML = '<option value="">-- Seleccione un Jurado --</option>';
        // 3. Llenar el combo con los jurados
        if (jurados.length === 0) {
            console.warn("⚠️ No hay jurados registrados. Debe agregar jurados primero.");
        }
        jurados.forEach(jurado => {
            const option = document.createElement('option');
            option.value = jurado.nombre;
            option.textContent = `${jurado.nombre} (${jurado.categoria})`;
            this.inJurado.appendChild(option);
        });
        // 4. Establecer la selección actual si existe
        if (this.Puntuacion.Jurado) {
            this.inJurado.value = this.Puntuacion.Jurado;
        }
    }
    llenarComboEquipos() {
        console.log("🔄 VISTA PUNTUACIÓN - Llenando combo de equipos...");
        // Limpiar opciones anteriores
        this.inEquipo.innerHTML = '<option value="">-- Seleccione un Equipo --</option>';
        // Llenar el combo con los equipos disponibles
        this.equiposDisponibles.forEach(equipo => {
            const option = document.createElement('option');
            option.value = equipo;
            option.textContent = equipo;
            this.inEquipo.appendChild(option);
        });
        console.log("✅ VISTA PUNTUACIÓN - Equipos cargados:", this.equiposDisponibles.length);
        // Establecer la selección actual si existe
        if (this.Puntuacion.equipo) {
            this.inEquipo.value = this.Puntuacion.equipo;
        }
    }
    // ✅ NUEVO MÉTODO: Guardar la categoría del jurado seleccionado
    guardarCategoriaJurado() {
        const nombreJurado = this.inJurado.value.trim();
        if (!nombreJurado || !this.controlador) {
            this.Puntuacion.categoriaJurado = "";
            return;
        }
        // Buscar el jurado en la lista de jurados del controlador
        const jurados = this.controlador.dtJurado;
        const juradoEncontrado = jurados.find(j => j.nombre.trim() === nombreJurado);
        if (juradoEncontrado) {
            this.Puntuacion.categoriaJurado = juradoEncontrado.categoria;
            console.log("🔄 Categoría del jurado guardada:", this.Puntuacion.categoriaJurado);
        }
        else {
            this.Puntuacion.categoriaJurado = "";
            console.warn("⚠️ Jurado no encontrado en la lista:", nombreJurado);
        }
    }
    // 📋 MÉTODO PARA LLENAR LA TABLA DE VALORACIONES
    llenarTablaValoraciones() {
        console.log("📋 VISTA PUNTUACIÓN - Llenando tabla de valoraciones...");
        if (!this.tbodyValoraciones) {
            this.tbodyValoraciones = document.getElementById('puntuacion_tablaValoraciones');
        }
        if (!this.tbodyValoraciones) {
            console.warn("⚠️ No se encontró el tbody de valoraciones");
            return;
        }
        if (!this.controlador) {
            console.warn("⚠️ No hay controlador disponible");
            return;
        }
        const puntuaciones = this.controlador.dtPuntuacion;
        // ✅ CORRECCIÓN: Generar mapa dinámico de jurados con IDs (combinar con mapa original)
        const mapaJuradoId = Object.assign(Object.assign({}, this.mapaJuradoIdOriginal), this.generarMapaJurados());
        // Usar el mapa de equipos de la clase
        // Limpiar la tabla
        this.tbodyValoraciones.innerHTML = '';
        // Si no hay valoraciones
        if (puntuaciones.length === 0) {
            this.tbodyValoraciones.innerHTML = '<tr><td colspan="3" style="text-align: center; color: #666; padding: 20px;">No hay valoraciones registradas</td></tr>';
            return;
        }
        // Llenar la tabla
        puntuaciones.forEach((p, index) => {
            const idJurado = mapaJuradoId[p.Jurado.trim().toLowerCase()] || `J${(index + 1).toString().padStart(2, '0')}`;
            const idEquipo = this.mapaEquipoId[p.equipo.trim().toLowerCase()] || 'N/A';
            const fila = document.createElement('tr');
            fila.innerHTML = `
        <td style="padding: 10px; border: 1px solid #ddd; text-align: center; font-weight: 600; color: #2C3E50;">${idJurado}</td>
        <td style="padding: 10px; border: 1px solid #ddd; text-align: center; font-weight: 600; color: #2C3E50;">${idEquipo}</td>
        <td style="padding: 10px; border: 1px solid #ddd; text-align: center; font-weight: 700; color: #27ae60;">${p.puntuacionMax}</td>
      `;
            this.tbodyValoraciones.appendChild(fila);
        });
        console.log("✅ Tabla actualizada con", puntuaciones.length, "registros");
    }
    // ✅ NUEVO MÉTODO: Generar mapa dinámico de jurados con IDs
    generarMapaJurados() {
        if (!this.controlador) {
            return {};
        }
        const jurados = this.controlador.dtJurado;
        const mapa = {};
        jurados.forEach((jurado, index) => {
            const id = `J${(index + 1).toString().padStart(2, '0')}`;
            mapa[jurado.nombre.trim().toLowerCase()] = id;
            // También guardar variantes en minúsculas/mayúsculas
            mapa[jurado.nombre.toLowerCase()] = id;
        });
        console.log("🔄 Mapa de jurados generado:", mapa);
        return mapa;
    }
    show({ ver = false, Puntuacion, opcion, } = {
        ver: false,
    }) {
        super.show({ ver });
        // Establecer la opción PRIMERO
        if (opcion) {
            this.opcion = opcion;
            console.log("🔄 VISTA PUNTUACIÓN - Opción establecida:", this.opcion);
        }
        else if (ver) {
            this.opcion = opcionFicha.add;
            console.log("🔄 VISTA PUNTUACIÓN - Opción por defecto: add");
        }
        if (Puntuacion) {
            this.Puntuacion.puntuacionMax = this.inPuntuacionMax.valueAsNumber = Puntuacion.puntuacionMax;
            this.Puntuacion.equipo = this.inEquipo.value = Puntuacion.equipo;
            this.Puntuacion.Jurado = this.inJurado.value = Puntuacion.Jurado;
            this.Puntuacion.observacion = this.inObservacion.value = Puntuacion.observacion;
        }
        // Llenar combos y tabla SIEMPRE que se muestre la vista
        if (ver) {
            this.llenarComboJurados();
            this.llenarComboEquipos();
            this.llenarTablaValoraciones(); // ← LLAMAR DIRECTAMENTE
        }
        this.refresh();
    }
}
