<template>
  <div class="container mt-5">
    <h3 class="text-center mb-4">Consulta de Tarifas</h3>

    <div class="input-group mb-4">
      <input v-model="searchId" type="number" class="form-control" placeholder="Buscar por ID de tarifa" />
      <button class="btn btn-primary" @click="buscarTarifa">Buscar</button>
    </div>

    <div v-if="tarifa" class="card p-4 shadow-sm">
      <h5 class="mb-3">Información de la Tarifa</h5>
      <ul class="list-group">
        <li class="list-group-item"><b>ID:</b> {{ tarifa.idTarifa }}</li>
        <li class="list-group-item"><b>Tarifa:</b> {{ tarifa.tarifa }}</li>
        <li class="list-group-item"><b>Concepto:</b> {{ tarifa.concepto }}</li>
        <li class="list-group-item"><b>Estatus:</b> {{ tarifa.estatus.descripcion }}</li>
        <li class="list-group-item"><b>Tipo Producto:</b> {{ tarifa.tipoProducto }}</li>
        <li class="list-group-item"><b>Tipo Documento:</b> {{ tarifa.tipoDocumento.descripcion }}</li>
        <li class="list-group-item"><b>Días:</b> {{ tarifa.diaInicio }} - {{ tarifa.diaFin }}</li>
        <li class="list-group-item"><b>Importe:</b> {{ tarifa.importe }}</li>
        <li class="list-group-item">
          <b>Aplicativos:</b>
          <ul>
            <li v-for="(app, i) in tarifa.aplicativos" :key="i">
              {{ app.aplicativo }} - {{ app.cuotaAplicativo }}
            </li>
          </ul>
        </li>
      </ul>
    </div>

    <div class="mt-5">
      <h5>Registros Locales Guardados</h5>
      <ul v-if="registrosLocales.length" class="list-group">
        <li v-for="r in registrosLocales" :key="r.idTarifa" class="list-group-item">
          {{ r.idTarifa }} - {{ r.tarifa }} ({{ r.concepto }})
        </li>
      </ul>
      <p v-else class="text-muted">No hay registros locales</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { TarifaModel } from '../models/TarifaModel'


const searchId = ref<number | null>(null)
const tarifa = ref<TarifaModel | null>(null)
const registrosLocales = ref<TarifaModel[]>([])


const tarifasApi = [
  {
    idTarifa: 1,
    tarifa: 'Tarifa Básica',
    concepto: 'Servicio General',
    estatus: { descripcion: 'Activo' },
    tipoProducto: 'Producto A',
    tipoDocumento: { descripcion: 'Factura' },
    diaInicio: '2025-01-01',
    diaFin: '2025-12-31',
    importe: 250,
    fh_ultima_modificacion: '2025-11-01T10:00:00',
    aplicativos: [{ aplicativo: 'AppX', cuotaAplicativo: '10.5' }]
  }
]

onMounted(() => {
  const localData = localStorage.getItem('tarifas')
  if (localData) registrosLocales.value = JSON.parse(localData)
})

function buscarTarifa() {
  tarifa.value = null

  if (!searchId.value) {
    alert('Ingresa un ID válido')
    return
  }

  const remoto = tarifasApi.find(t => t.idTarifa === searchId.value)
  if (remoto) {
    tarifa.value = remoto
    return
  }

  const local = registrosLocales.value.find(t => t.idTarifa === searchId.value)
  if (local) {
    tarifa.value = local
  } else {
    alert('No se encontró información con ese ID')
  }
}
</script>
