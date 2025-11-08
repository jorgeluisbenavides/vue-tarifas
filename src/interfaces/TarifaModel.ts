import type { AplicativoModel } from "./AplicativoModel"
import type { EstatusModel } from "./EstatusModel"

export interface TarifaModel {
  idTarifa: number
  tarifa: string
  concepto: string
  estatus: EstatusModel
  tipoProducto: string
  tipoDocumento: EstatusModel
  diaInicio: string
  diaFin: string
  importe: number
  fh_ultima_modificacion: string
  aplicativos: AplicativoModel[]
}