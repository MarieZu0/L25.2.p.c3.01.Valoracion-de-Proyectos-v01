import Cl_dcytDb from "https://gtplus.net/forms2/dcytDb/api/Cl_dcytDb.php?v251110-2150";
import Cl_mPuntuacion from "./Cl_mPuntuacion.js";
import Cl_mJurado from "./Cl_mJurado.js";
export default class mPrincipal {
    constructor() {
        this.tbJurado = "Jurado";
        this.tbPuntuacion = "Puntuacion";
        // Lista de todos los equipos disponibles (DEL ARCHIVO)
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
        // JURADOS PRECARGADOS (DEL ARCHIVO)
        this.juradosPrecargados = [
            { id: 0, creadoEl: new Date().toISOString(), alias: "J01", nombre: "Ana Pérez", categoria: "Experto Externo" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J02", nombre: "Luis Gómez", categoria: "Experto Externo" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J03", nombre: "Marta Ruiz", categoria: "Experto Externo" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J04", nombre: "Carlos Soto", categoria: "Experto Externo" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J05", nombre: "Julia León", categoria: "Docente" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J06", nombre: "Pedro Díaz", categoria: "Docente" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J07", nombre: "Elena Mora", categoria: "Docente" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J08", nombre: "Diego Cruz", categoria: "Docente" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J09", nombre: "Rosa Vega", categoria: "Estudiante Avanzado" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J10", nombre: "Miguel Roa", categoria: "Estudiante Avanzado" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J11", nombre: "Laura Gil", categoria: "Estudiante Avanzado" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J12", nombre: "Jorge Rey", categoria: "Estudiante Avanzado" },
        ];
        // VALORACIONES PRECARGADAS (DEL ARCHIVO)
        this.valoracionesPrecargadas = [
            { id: 0, creadoEl: new Date().toISOString(), alias: "J01_E01", Jurado: "Ana Pérez", equipo: "Sistema IoT Ambiental", puntuacionMax: 88.95, observacion: "", categoriaJurado: "Experto Externo" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J01_E03", Jurado: "Ana Pérez", equipo: "App Gestión de Laboratorios", puntuacionMax: 82.05, observacion: "", categoriaJurado: "Experto Externo" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J01_E05", Jurado: "Ana Pérez", equipo: "Simulador de Redes", puntuacionMax: 86.05, observacion: "", categoriaJurado: "Experto Externo" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J01_E07", Jurado: "Ana Pérez", equipo: "Asistente de Escritura Técnica", puntuacionMax: 85.65, observacion: "", categoriaJurado: "Experto Externo" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J02_E02", Jurado: "Luis Gómez", equipo: "Plataforma Tutorías IA", puntuacionMax: 87.95, observacion: "", categoriaJurado: "Experto Externo" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J02_E04", Jurado: "Luis Gómez", equipo: "Dashboard Académico Web", puntuacionMax: 81.90, observacion: "", categoriaJurado: "Experto Externo" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J02_E06", Jurado: "Luis Gómez", equipo: "Visor de Datos Científicos", puntuacionMax: 85.95, observacion: "", categoriaJurado: "Experto Externo" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J02_E08", Jurado: "Luis Gómez", equipo: "Sistema de Turnos en Línea", puntuacionMax: 83.05, observacion: "", categoriaJurado: "Experto Externo" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J03_E01", Jurado: "Marta Ruiz", equipo: "Sistema IoT Ambiental", puntuacionMax: 87.70, observacion: "", categoriaJurado: "Experto Externo" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J03_E04", Jurado: "Marta Ruiz", equipo: "Dashboard Académico Web", puntuacionMax: 80.95, observacion: "", categoriaJurado: "Experto Externo" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J03_E05", Jurado: "Marta Ruiz", equipo: "Simulador de Redes", puntuacionMax: 88.40, observacion: "", categoriaJurado: "Experto Externo" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J03_E08", Jurado: "Marta Ruiz", equipo: "Sistema de Turnos en Línea", puntuacionMax: 83.30, observacion: "", categoriaJurado: "Experto Externo" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J04_E02", Jurado: "Carlos Soto", equipo: "Plataforma Tutorías IA", puntuacionMax: 86.90, observacion: "", categoriaJurado: "Experto Externo" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J04_E03", Jurado: "Carlos Soto", equipo: "App Gestión de Laboratorios", puntuacionMax: 81.55, observacion: "", categoriaJurado: "Experto Externo" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J04_E06", Jurado: "Carlos Soto", equipo: "Visor de Datos Científicos", puntuacionMax: 84.85, observacion: "", categoriaJurado: "Experto Externo" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J04_E07", Jurado: "Carlos Soto", equipo: "Asistente de Escritura Técnica", puntuacionMax: 84.70, observacion: "", categoriaJurado: "Experto Externo" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J05_E01", Jurado: "Julia León", equipo: "Sistema IoT Ambiental", puntuacionMax: 85.05, observacion: "", categoriaJurado: "Docente" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J05_E02", Jurado: "Julia León", equipo: "Plataforma Tutorías IA", puntuacionMax: 83.30, observacion: "", categoriaJurado: "Docente" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J05_E05", Jurado: "Julia León", equipo: "Simulador de Redes", puntuacionMax: 86.10, observacion: "", categoriaJurado: "Docente" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J05_E06", Jurado: "Julia León", equipo: "Visor de Datos Científicos", puntuacionMax: 82.00, observacion: "", categoriaJurado: "Docente" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J06_E03", Jurado: "Pedro Díaz", equipo: "App Gestión de Laboratorios", puntuacionMax: 80.95, observacion: "", categoriaJurado: "Docente" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J06_E04", Jurado: "Pedro Díaz", equipo: "Dashboard Académico Web", puntuacionMax: 83.05, observacion: "", categoriaJurado: "Docente" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J06_E07", Jurado: "Pedro Díaz", equipo: "Asistente de Escritura Técnica", puntuacionMax: 82.70, observacion: "", categoriaJurado: "Docente" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J06_E08", Jurado: "Pedro Díaz", equipo: "Sistema de Turnos en Línea", puntuacionMax: 81.15, observacion: "", categoriaJurado: "Docente" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J07_E01", Jurado: "Elena Mora", equipo: "Sistema IoT Ambiental", puntuacionMax: 84.15, observacion: "", categoriaJurado: "Docente" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J07_E06", Jurado: "Elena Mora", equipo: "Visor de Datos Científicos", puntuacionMax: 82.95, observacion: "", categoriaJurado: "Docente" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J07_E07", Jurado: "Elena Mora", equipo: "Asistente de Escritura Técnica", puntuacionMax: 82.15, observacion: "", categoriaJurado: "Docente" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J07_E08", Jurado: "Elena Mora", equipo: "Sistema de Turnos en Línea", puntuacionMax: 80.25, observacion: "", categoriaJurado: "Docente" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J08_E02", Jurado: "Diego Cruz", equipo: "Plataforma Tutorías IA", puntuacionMax: 83.05, observacion: "", categoriaJurado: "Docente" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J08_E03", Jurado: "Diego Cruz", equipo: "App Gestión de Laboratorios", puntuacionMax: 81.25, observacion: "", categoriaJurado: "Docente" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J08_E04", Jurado: "Diego Cruz", equipo: "Dashboard Académico Web", puntuacionMax: 83.30, observacion: "", categoriaJurado: "Docente" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J08_E05", Jurado: "Diego Cruz", equipo: "Simulador de Redes", puntuacionMax: 84.15, observacion: "", categoriaJurado: "Docente" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J09_E01", Jurado: "Rosa Vega", equipo: "Sistema IoT Ambiental", puntuacionMax: 83.30, observacion: "", categoriaJurado: "Estudiante Avanzado" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J09_E02", Jurado: "Rosa Vega", equipo: "Plataforma Tutorías IA", puntuacionMax: 81.25, observacion: "", categoriaJurado: "Estudiante Avanzado" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J09_E05", Jurado: "Rosa Vega", equipo: "Simulador de Redes", puntuacionMax: 82.15, observacion: "", categoriaJurado: "Estudiante Avanzado" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J09_E08", Jurado: "Rosa Vega", equipo: "Sistema de Turnos en Línea", puntuacionMax: 80.10, observacion: "", categoriaJurado: "Estudiante Avanzado" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J10_E03", Jurado: "Miguel Roa", equipo: "App Gestión de Laboratorios", puntuacionMax: 80.10, observacion: "", categoriaJurado: "Estudiante Avanzado" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J10_E04", Jurado: "Miguel Roa", equipo: "Dashboard Académico Web", puntuacionMax: 81.25, observacion: "", categoriaJurado: "Estudiante Avanzado" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J10_E06", Jurado: "Miguel Roa", equipo: "Visor de Datos Científicos", puntuacionMax: 82.15, observacion: "", categoriaJurado: "Estudiante Avanzado" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J10_E07", Jurado: "Miguel Roa", equipo: "Asistente de Escritura Técnica", puntuacionMax: 81.25, observacion: "", categoriaJurado: "Estudiante Avanzado" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J11_E01", Jurado: "Laura Gil", equipo: "Sistema IoT Ambiental", puntuacionMax: 82.15, observacion: "", categoriaJurado: "Estudiante Avanzado" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J11_E05", Jurado: "Laura Gil", equipo: "Simulador de Redes", puntuacionMax: 83.30, observacion: "", categoriaJurado: "Estudiante Avanzado" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J11_E06", Jurado: "Laura Gil", equipo: "Visor de Datos Científicos", puntuacionMax: 81.25, observacion: "", categoriaJurado: "Estudiante Avanzado" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J11_E08", Jurado: "Laura Gil", equipo: "Sistema de Turnos en Línea", puntuacionMax: 79.35, observacion: "", categoriaJurado: "Estudiante Avanzado" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J12_E02", Jurado: "Jorge Rey", equipo: "Plataforma Tutorías IA", puntuacionMax: 80.10, observacion: "", categoriaJurado: "Estudiante Avanzado" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J12_E03", Jurado: "Jorge Rey", equipo: "App Gestión de Laboratorios", puntuacionMax: 79.35, observacion: "", categoriaJurado: "Estudiante Avanzado" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J12_E04", Jurado: "Jorge Rey", equipo: "Dashboard Académico Web", puntuacionMax: 80.10, observacion: "", categoriaJurado: "Estudiante Avanzado" },
            { id: 0, creadoEl: new Date().toISOString(), alias: "J12_E07", Jurado: "Jorge Rey", equipo: "Asistente de Escritura Técnica", puntuacionMax: 79.35, observacion: "", categoriaJurado: "Estudiante Avanzado" },
        ];
        this.db = new Cl_dcytDb({ aliasCuenta: "TERANEXUS CORE" });
        this.Jurados = [];
        this.Puntuacion = [];
    }
    addJurado({ dtJurado, callback, }) {
        let Jurado = new Cl_mJurado(dtJurado);
        // Validar que no exista otra Jurado con el mismo código
        // Validar que la Jurado sea correcta
        if (!Jurado.juradoOk)
            callback(" Jurado no es correcta.");
        // Guardar la Jurado
        else
            this.db.addRecord({
                tabla: this.tbJurado,
                registroAlias: dtJurado.nombre, // Usar nombre como alias único (permite múltiples de misma categoría)
                object: Jurado,
                callback: ({ id, objects: Jurados, error }) => {
                    if (!error) {
                        this.llenarJurados(Jurados);
                        this.sincronizarWebStorage(); // 💾 Guardar en web storage
                        console.log("✅ MODELO - Jurado agregado y sincronizado");
                    }
                    console.log("ID nuevo Jurado:", this.Jurados);
                    callback === null || callback === void 0 ? void 0 : callback(error);
                },
            });
    }
    editJurado({ dtJurado, callback, }) {
        let Jurado = new Cl_mJurado(dtJurado);
        // Validar que la Jurado sea correcta
        if (!Jurado.juradoOk)
            callback("El Jurado no es correcto.");
        else
            this.db.editRecord({
                tabla: this.tbJurado,
                object: Jurado,
                callback: ({ objects: Jurados, error }) => {
                    if (!error) {
                        console.log("🔧 MODELO - Cambios guardados exitosamente");
                        console.log("🔧 MODELO - Jurados recibidos de BD:", Jurados);
                        // ✅ SOLUCIÓN: Recargar todos los datos desde la BD después de editar
                        console.log("🔄 MODELO - Recargando todos los jurados desde la BD...");
                        this.db.listRecords({
                            tabla: this.tbJurado,
                            callback: ({ objects, error: listError }) => {
                                if (!listError && objects) {
                                    console.log("🔄 MODELO - Datos actualizados recibidos:", objects);
                                    // ✅ FORZAR RECARGA COMPLETA Y ACTUALIZACIÓN
                                    this.llenarJurados(objects);
                                    // ✅ VERIFICAR QUE LOS DATOS ESTÁN EN EL ARRAY
                                    console.log("🔄 MODELO - Array Jurados actualizado:", this.Jurados.length);
                                    console.log("🔄 MODELO - Jurados finales:", this.Jurados.map(j => `${j.nombre} (${j.categoria})`));
                                    // ✅ FORZAR ACTUALIZACIÓN DE LA VISTA
                                    setTimeout(() => {
                                        console.log("🔄 MODELO - Forzando recarga de la vista...");
                                        this.cargar((error) => {
                                            if (!error) {
                                                console.log("🔄 MODELO - Vista recargada exitosamente");
                                            }
                                        });
                                    }, 100);
                                }
                                callback(false);
                            }
                        });
                    }
                    else {
                        console.error("🔧 MODELO - Error al guardar cambios:", error);
                        callback(error);
                    }
                },
            });
    }
    deleteJurado({ nombre, callback, }) {
        console.log("🔍 Modelo - Intentando eliminar jurado:", nombre);
        // VALIDACIÓN: Verificar que el nombre no esté vacío
        if (!nombre || nombre.trim() === "") {
            console.error("❌ Error: Nombre está vacío en el modelo");
            callback("El nombre del jurado está vacío");
            return;
        }
        const nombreTrim = nombre.trim();
        console.log("🔍 Buscando jurado con nombre:", nombreTrim);
        let indice = this.Jurados.findIndex((m) => m.nombre === nombreTrim);
        // Verificar si la Jurado existe
        if (indice === -1) {
            console.error("❌ Jurado no encontrado:", nombreTrim);
            console.log("🔍 Jurados disponibles:", this.Jurados.map(j => j.nombre));
            callback(`el Jurado con Nombre ${nombreTrim} no existe.`);
        }
        else {
            // Verificar si están inscritos Puntuacions en la Jurado
            // Eliminar la Jurado
            this.db.deleteRecord({
                tabla: this.tbJurado,
                object: this.Jurados[indice],
                callback: ({ objects: Jurados, error }) => {
                    if (!error)
                        this.llenarJurados(Jurados);
                    this.sincronizarWebStorage(); // 💾 Guardar en web storage
                    callback === null || callback === void 0 ? void 0 : callback(error);
                },
            });
        }
    }
    // codigo para Puntuacion
    addPuntuacion({ dtPuntuacion, callback, }) {
        console.log("🔢 MODELO - Intentando agregar puntuación:", dtPuntuacion);
        let Puntuacion = new Cl_mPuntuacion(dtPuntuacion);
        // Validar que la puntuación sea correcta
        if (!Puntuacion.PuntuacionOk) {
            console.error("❌ MODELO - Puntuación inválida:", Puntuacion);
            callback("La puntuación no es correcta.");
            return;
        }
        // ✅ VALIDACIÓN FINAL: Verificar duplicados antes de guardar
        const puntuacionesExistentes = this.Puntuacion.map(p => p.toJSON());
        if (!Cl_mPuntuacion.puedePuntuarJuradoEquipo(dtPuntuacion.Jurado, dtPuntuacion.equipo, puntuacionesExistentes)) {
            console.error("❌ MODELO - Validación fallida: El jurado ya puntúo este equipo");
            callback(Cl_mPuntuacion.obtenerErrorJuradoYaPuntuo(dtPuntuacion.Jurado, dtPuntuacion.equipo));
            return;
        }
        console.log("✅ MODELO - Puntuación válida, guardando en BD...");
        this.db.addRecord({
            tabla: this.tbPuntuacion,
            registroAlias: `${dtPuntuacion.equipo.replace(/[^A-Z]/g, '').substring(0, 8)}_${(Date.now() % 10000).toString().padStart(4, '0')}`,
            object: Puntuacion,
            callback: ({ id, objects: Puntuacion, error }) => {
                if (!error) {
                    console.log("✅ MODELO - Puntuación guardada exitosamente");
                    console.log("🔢 MODELO - Datos recibidos de BD:", Puntuacion);
                    this.llenarPuntuacion(Puntuacion);
                    console.log("🔢 MODELO - Array Puntuacion actualizado:", this.Puntuacion.length, "elementos");
                    this.sincronizarWebStorage(); // 💾 Guardar en web storage
                    console.log("🔢 MODELO - Array Puntuacion actualizado:", this.Puntuacion.length, "elementos");
                }
                else {
                    console.error("❌ MODELO - Error guardando puntuación:", error);
                }
                callback === null || callback === void 0 ? void 0 : callback(error);
            },
        });
    }
    // codigo para reporte
    determinarPesoJurado(categoria) {
        console.log(`🔍 DEBUG - Calculando peso para categoría: "${categoria}"`);
        switch (categoria.toLowerCase()) {
            case 'experto externo': return 3;
            case 'docente': return 2;
            case 'estudiante avanzado': return 1;
            default: return 1;
        }
    }
    generarReporte() {
        console.log("📊 MODELO - Generando reporte...");
        console.log(`📊 MODELO - Jurados cargados: ${this.Jurados.length}`);
        console.log(`📊 MODELO - Puntuaciones cargadas: ${this.Puntuacion.length}`);
        console.log(`📊 MODELO - Jurados:`, this.Jurados.map(j => j.nombre));
        const resultadosPorEquipo = {};
        // 1. INICIALIZAR TODOS LOS EQUIPOS (aunque no tengan puntuaciones)
        this.equiposDisponibles.forEach(equipo => {
            resultadosPorEquipo[equipo] = { puntuaciones: [] };
        });
        // 2. Agregar las puntuaciones existentes a cada equipo
        this.Puntuacion.forEach(p => {
            const equipo = p.equipo;
            if (!resultadosPorEquipo[equipo]) {
                resultadosPorEquipo[equipo] = { puntuaciones: [] };
            }
            // ✅ USAR categoriaJurado directamente de la puntuación
            resultadosPorEquipo[equipo].puntuaciones.push({
                puntuacion: p.puntuacionMax,
                categoriaJurado: p.categoriaJurado
            });
        });
        // 2. Agregar las puntuaciones existentes a cada equi
        const resultados = [];
        // 3. Calcular la ponderación y el promedio para cada equipo
        let contadorEquipo = 1;
        for (const equipo in resultadosPorEquipo) {
            const data = resultadosPorEquipo[equipo].puntuaciones;
            let sumaPonderada = 0;
            let pesoTotal = 0;
            const componentes = [];
            const pesosComponentes = [];
            if (data.length > 0) {
                data.forEach(({ puntuacion, categoriaJurado }) => {
                    const peso = this.determinarPesoJurado(categoriaJurado);
                    console.log(`🔍 DEBUG - Puntuación: ${puntuacion}, Categoría: "${categoriaJurado}", Peso: ${peso}`);
                    const producto = puntuacion * peso;
                    sumaPonderada += producto;
                    pesoTotal += peso;
                    // Formato para las expresiones matemáticas
                    componentes.push(`${puntuacion}×${peso}`);
                    pesosComponentes.push(`${peso}`);
                });
            }
            const promedio = pesoTotal > 0 ? (sumaPonderada / pesoTotal) : 0;
            const expresionMatematica = data.length > 0 ? `${componentes.join(' + ')} = ${sumaPonderada}` : 'Sin valoraciones';
            const expresionPesos = data.length > 0 ? `${pesosComponentes.join(' + ')} = ${pesoTotal}` : '0';
            // ID secuencial para cada equipo
            const idEquipo = `E${contadorEquipo.toString().padStart(2, '0')}`;
            contadorEquipo++;
            resultados.push({
                id_equipo: idEquipo,
                nombre_equipo: equipo,
                suma_ponderada: expresionMatematica,
                peso_total: expresionPesos,
                puntaje_final: Math.round(promedio * 100) / 100,
                ranking: 0
            });
        }
        // 4. Ordenar por puntaje_final (de mayor a menor) y asignar el ranking
        resultados.sort((a, b) => b.puntaje_final - a.puntaje_final);
        resultados.forEach((r, index) => {
            r.ranking = index + 1;
        });
        console.log("📊 MODELO - Reporte generado:", resultados.length, "equipos");
        return resultados;
    }
    dtJurado() {
        console.log("🔍 MODELO - dtJurado() llamado - Retornando:", this.Jurados.length, "jurados");
        console.log("🔍 MODELO - Contenido actual:", this.Jurados.map(j => `${j.nombre} (${j.categoria})`));
        const result = this.Jurados.map((m) => m.toJSON());
        console.log("🔍 MODELO - dtJurado() retornando array:", result.length, "elementos");
        return result;
    }
    dtPuntuacion() {
        return this.Puntuacion.map((e) => e.toJSON());
    }
    Jurado(nombre) {
        const nombreNorm = nombre.trim().toLowerCase();
        let Jurado = this.Jurados.find((m) => m.nombre.trim().toLowerCase() === nombreNorm);
        return Jurado ? Jurado : null;
    }
    cargar(callback) {
        console.log("🔄 MODELO - Iniciando carga de datos...");
        // ✅ SOLUCIÓN: Forzar siempre los datos precargados nuevos (ignorar localStorage y BD)
        console.log("ℹ️ MODELO - Forzando datos precargados nuevos...");
        this.llenarJurados(this.juradosPrecargados);
        this.llenarPuntuacion(this.valoracionesPrecargadas);
        console.log("✅ MODELO - Datos precargados nuevos cargados:");
        console.log(`   - Jurados: ${this.Jurados.length}`);
        console.log(`   - Puntuaciones: ${this.Puntuacion.length}`);
        console.log("   - Lista de jurados:", this.Jurados.map(j => `${j.nombre} (${j.categoria})`));
        callback(false);
    }
    llenarJurados(Jurados) {
        this.Jurados = [];
        Jurados.forEach((Jurado) => this.Jurados.push(new Cl_mJurado(Jurado)));
    }
    llenarPuntuacion(Puntuacion) {
        this.Puntuacion = [];
        Puntuacion.forEach((Puntuacion) => this.Puntuacion.push(new Cl_mPuntuacion(Puntuacion)));
    }
    // 💾 MÉTODOS PARA PERSISTENCIA WEB STORAGE
    // 💾 MÉTODOS WEB STORAGE COMPLETOS
    guardarEnWebStorage(resultadosReporte) {
        try {
            const datos = {
                jurados: this.Jurados.map(j => j.toJSON()),
                puntuaciones: this.Puntuacion.map(p => p.toJSON()),
                reporte: resultadosReporte || null,
                timestamp: Date.now()
            };
            localStorage.setItem('sistemaJurados_webStorage', JSON.stringify(datos));
            console.log("💾 WEB STORAGE - Datos guardados exitosamente");
        }
        catch (error) {
            console.error("❌ WEB STORAGE - Error guardando:", error);
        }
    }
    cargarDesdeWebStorage() {
        var _a, _b;
        try {
            const datosStr = localStorage.getItem('sistemaJurados_webStorage');
            if (datosStr) {
                const datos = JSON.parse(datosStr);
                console.log("💾 WEB STORAGE - Datos cargados:", (_a = datos.jurados) === null || _a === void 0 ? void 0 : _a.length, "jurados,", (_b = datos.puntuaciones) === null || _b === void 0 ? void 0 : _b.length, "puntuaciones");
                return {
                    jurados: datos.jurados || [],
                    puntuaciones: datos.puntuaciones || [],
                    reporte: datos.reporte || null
                };
            }
        }
        catch (error) {
            console.error("❌ WEB STORAGE - Error cargando:", error);
        }
        return { jurados: [], puntuaciones: [] };
    }
    sincronizarWebStorage() {
        try {
            if (this.Jurados.length > 0 || this.Puntuacion.length > 0) {
                this.guardarEnWebStorage();
            }
        }
        catch (error) {
            console.error("❌ WEB STORAGE - Error sincronizando:", error);
        }
    }
    limpiarWebStorage() {
        try {
            localStorage.removeItem('sistemaJurados_webStorage');
            console.log("🗑️ WEB STORAGE - Datos eliminados");
        }
        catch (error) {
            console.error("❌ WEB STORAGE - Error limpiando:", error);
        }
    }
}
