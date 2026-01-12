import Cl_mTablaWeb from "./tools/Cl_mTablaWeb.js";

export interface iPuntuacion {
  id: number | null;
  creadoEl: string | null;
  alias: string | null;
  Jurado: string;
  equipo: string;
  puntuacionMax: number;
  observacion: string;
  categoriaJurado: string;

}

export default class Cl_mPuntuacion extends Cl_mTablaWeb {
    private _Jurado: string = "";
    private _equipo: string = "";
    private _puntuacionMax: number = 0;
    private _observacion: string = "";
    private _categoriaJurado: string = "";

  constructor({ id, creadoEl, alias,  Jurado, equipo, puntuacionMax, observacion, categoriaJurado}: iPuntuacion) {
    super({ id, creadoEl, alias });
    this.Jurado = Jurado;
    this.equipo = equipo;
    this.puntuacionMax = puntuacionMax;
    this.observacion = observacion;
    this._categoriaJurado = categoriaJurado;
  }
  set categoriaJurado(categoriaJurado: string) {
    this._categoriaJurado = categoriaJurado;
  }
  get categoriaJurado(): string {
    return this._categoriaJurado;
  }
  set observacion(observacion: string) {
    this._observacion = observacion;
  }
    get observacion(): string {
    return this._observacion;
  }
  set equipo(equipo: string) {
    this._equipo = equipo;
  }
  get equipo(): string {
    return this._equipo;
  }
  set Jurado(Jurado: string) {
    this._Jurado = Jurado;
  }
  get Jurado(): string {
    return this._Jurado;
  }
  set puntuacionMax(puntuacionMax: number) {
    this._puntuacionMax = puntuacionMax;
  }
    get puntuacionMax(): number {
    return this._puntuacionMax;
  }

  get JuradoOk(): boolean {
    return this.Jurado.length > 5;
  }
  get PuntuacionOk(): boolean {
  return this.equipo.length > 0 && this.JuradoOk && this.PuntuacionMaxOk;
}
get PuntuacionMaxOk(): boolean {
  return this.puntuacionMax >= 0 && this.puntuacionMax <= 100;
}
 static determinarPesoJurado(categoria: string): number {
    const categoriaLower = categoria.toLowerCase();
    if (categoriaLower.includes('experto externo')) {
      return 3;
    } else if (categoriaLower.includes('docente')) {
      return 2;
    } else {
      // Estudiante Avanzado u otros
      return 1;
    }
  }
    /**
   * ✅ Valida si un jurado puede puntuar un equipo específico
   * @param jurado Nombre del jurado
   * @param equipo Nombre del equipo
   * @param puntuacionesExistentes Array de puntuaciones existentes
   * @returns true si el jurado puede puntuar, false si ya puntúo ese equipo
   */
  static puedePuntuarJuradoEquipo(
    jurado: string, 
    equipo: string, 
    puntuacionesExistentes: iPuntuacion[]
  ): boolean {
    // Normalizar: trim y lowercase para comparación robusta
    const juradoNorm = jurado.trim().toLowerCase();
    const equipoNorm = equipo.trim().toLowerCase();
    
    const yaExiste = puntuacionesExistentes.some(
      p => p.Jurado.trim().toLowerCase() === juradoNorm && 
           p.equipo.trim().toLowerCase() === equipoNorm
    );
    
    console.log(`🔍 Validando duplicado: Jurado="${jurado}" Equipo="${equipo}" -> ${yaExiste ? 'YA EXISTE' : 'OK'}`);
    
    return !yaExiste;
  }

  /**
   * Obtiene el mensaje de error específico cuando un jurado ya puntúo un equipo
   * @param jurado Nombre del jurado
   * @param equipo Nombre del equipo
   * @returns Mensaje de error descriptivo
   */
  static obtenerErrorJuradoYaPuntuo(jurado: string, equipo: string): string {
    return `El jurado "${jurado}" ya ha puntuado al equipo "${equipo}". Un jurado solo puede puntuar cada equipo una vez.`;
  }
  
  toJSON(): iPuntuacion {
    // unir los datos de la clase base con los de la clase derivada, usando super.toJSON()
    return {
      ...super.toJSON(),
      Jurado: this._Jurado,
      equipo: this._equipo,
      puntuacionMax: this._puntuacionMax,
      observacion: this._observacion,
      categoriaJurado: this._categoriaJurado


    };
  }
}