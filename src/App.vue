<script setup lang="ts"></script>

<template>

  <div class="justify-content-center align-items-center">
    <b-card no-body>
      <b-tabs card>
        <b-tab title="Consulta" active>
          <b-card-text>Consulta</b-card-text>
        </b-tab>
        <b-tab title="Alta">
          <b-card-text>
            <TarifaForm />
          </b-card-text>
        </b-tab>
      </b-tabs>
    </b-card>
  </div>
</template>

<script setup>
import TarifaForm from './components/TarifaForm.vue'
</script>

<style scoped></style>
