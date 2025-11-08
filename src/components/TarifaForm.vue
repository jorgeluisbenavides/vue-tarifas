<template>
  <div class="container py-4">
    <b-card title="Registro de Tarifa" class="shadow-sm">
      <b-form @submit.prevent="onSubmit">

        <b-form-group label="Tarifa" label-for="tarifa">
          <b-form-input id="tarifa" v-model="tarifa.tarifa" :class="{ 'is-invalid': $v.tarifa.tarifa.$error }" />
          <div class="invalid-feedback" v-if="$v.tarifa.tarifa.$error">
            La tarifa es obligatoria.
          </div>
        </b-form-group>

        <b-form-group label="Concepto" label-for="concepto">
          <b-form-input id="concepto" v-model="tarifa.concepto" :class="{ 'is-invalid': $v.tarifa.concepto.$error }" />
          <div class="invalid-feedback" v-if="$v.tarifa.concepto.$error">
            El concepto es obligatorio.
          </div>
        </b-form-group>

        <b-form-group label="Estatus" label-for="estatus">
          <b-form-select id="estatus" v-model="tarifa.estatus.descripcion" :options="estatusOptions"
            :class="{ 'is-invalid': $v.tarifa.estatus.descripcion.$error }" />
          <div class="invalid-feedback" v-if="$v.tarifa.estatus.descripcion.$error">
            Selecciona un estatus válido.
          </div>
        </b-form-group>

        <b-form-group label="Tipo de Producto" label-for="tipoProducto">
          <b-form-input id="tipoProducto" v-model="tarifa.tipoProducto"
            :class="{ 'is-invalid': $v.tarifa.tipoProducto.$error }" />
          <div class="invalid-feedback" v-if="$v.tarifa.tipoProducto.$error">
            El tipo de producto es obligatorio.
          </div>
        </b-form-group>

        <b-form-group label="Tipo de Documento" label-for="tipoDocumento">
          <b-form-select id="tipoDocumento" v-model="tarifa.tipoDocumento.descripcion" :options="documentoOptions"
            :class="{ 'is-invalid': $v.tarifa.tipoDocumento.descripcion.$error }" />
          <div class="invalid-feedback" v-if="$v.tarifa.tipoDocumento.descripcion.$error">
            Selecciona un tipo de documento.
          </div>
        </b-form-group>

        <div class="row">
          <div class="col-md-6">
            <b-form-group label="Día Inicio" label-for="diaInicio">
              <b-form-input id="diaInicio" type="date" v-model="tarifa.diaInicio"
                :class="{ 'is-invalid': $v.tarifa.diaInicio.$error }" />
              <div class="invalid-feedback" v-if="$v.tarifa.diaInicio.$error">
                Debes seleccionar una fecha válida.
              </div>
            </b-form-group>
          </div>
          <div class="col-md-6">
            <b-form-group label="Día Fin" label-for="diaFin">
              <b-form-input id="diaFin" type="date" v-model="tarifa.diaFin"
                :class="{ 'is-invalid': $v.tarifa.diaFin.$error }" />
              <div class="invalid-feedback" v-if="$v.tarifa.diaFin.$error">
                Debes seleccionar una fecha válida.
              </div>
            </b-form-group>
          </div>
        </div>

        <b-form-group label="Importe" label-for="importe">
          <b-form-input id="importe" type="number" step="0.01" v-model="tarifa.importe"
            :class="{ 'is-invalid': $v.tarifa.importe.$error }" />
          <div class="invalid-feedback" v-if="$v.tarifa.importe.$error">
            El importe debe ser mayor que 0.
          </div>
        </b-form-group>

        <b-card class="mb-3" title="Aplicativos">
          <table class="table table-bordered">
            <thead class="table-light">
              <tr>
                <th>Aplicativo</th>
                <th>Cuota</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(app, index) in tarifa.aplicativos" :key="index">
                <td>
                  <b-form-input v-model="app.aplicativo"
                    :class="{ 'is-invalid': $v.tarifa.aplicativos[index].aplicativo.$error }"></b-form-input>
                  <div class="invalid-feedback" v-if="$v.tarifa.aplicativos[index].aplicativo.$error">
                    Obligatorio.
                  </div>
                </td>
                <td>
                  <b-form-input v-model="app.cuotaAplicativo" type="number" step="0.01"
                    :class="{ 'is-invalid': $v.tarifa.aplicativos[index].cuotaAplicativo.$error }"></b-form-input>
                  <div class="invalid-feedback" v-if="$v.tarifa.aplicativos[index].cuotaAplicativo.$error">
                    Obligatorio.
                  </div>
                </td>
                <td>
                  <b-button variant="danger" size="sm" @click="removeAplicativo(index)">Eliminar</b-button>
                </td>
              </tr>
            </tbody>
          </table>
          <b-button variant="outline-primary" size="sm" @click="addAplicativo">
            + Agregar aplicativo
          </b-button>
        </b-card>

        <div class="text-end">
          <b-button type="submit" variant="success">Guardar</b-button>
        </div>
      </b-form>
    </b-card>

    <b-modal v-model="showModal" title="Datos guardados">
      <pre>{{ tarifa }}</pre>
    </b-modal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import useVuelidate from '@vuelidate/core'
import { required, minValue } from '@vuelidate/validators'
import { TarifaModel } from '@/interfaces/TarifaModel';

const tarifa = ref<TarifaModel>({
  idTarifa: 0,
  tarifa: '',
  concepto: '',
  estatus: { descripcion: '' },
  tipoProducto: '',
  tipoDocumento: { descripcion: '' },
  diaInicio: '',
  diaFin: '',
  importe: 0,
  fh_ultima_modificacion: '',
  aplicativos: []
})

const estatusOptions = ['Activo', 'Inactivo', 'Pendiente']
const documentoOptions = ['Factura', 'Nota de crédito', 'Otro']

const rules = {
  tarifa: {
    idTarifa: { required, minValue: minValue(1) },
    tarifa: { required },
    concepto: { required },
    estatus: { descripcion: { required } },
    tipoProducto: { required },
    tipoDocumento: { descripcion: { required } },
    diaInicio: { required },
    diaFin: { required },
    importe: { required, minValue: minValue(0.01) },
    aplicativos: {
      $each: {
        aplicativo: { required },
        cuotaAplicativo: { required }
      }
    }
  }
}

const $v = useVuelidate(rules, { tarifa })

const addAplicativo = () => {
  tarifa.value.aplicativos.push({ aplicativo: '', cuotaAplicativo: '' })
}

const removeAplicativo = (index: number) => {
  tarifa.value.aplicativos.splice(index, 1)
}

const showModal = ref(false)

const onSubmit = async () => {
  const isValid = await $v.value.$validate()
  if (!isValid) return
  tarifa.value.fh_ultima_modificacion = new Date().toISOString()
  showModal.value = true
}
</script>
