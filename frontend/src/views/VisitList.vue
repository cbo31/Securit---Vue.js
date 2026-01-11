<script setup>
  import { ref } from 'vue'

  const dialog = ref(false);
</script>


<template>
  <div class="bloc">
    <img src="/src/assets/logo.png" class="logo"/>

    <v-card 
      elevation="16"
      width="325"
    >
      <v-card-item>
        <v-card-title>Visits</v-card-title>
        <template v-slot:append>
          <v-btn icon="mdi-plus" density="compact" @click="dialog = !dialog"></v-btn>
        </template>
      </v-card-item>

      <v-table density="compact">
        <thead>
          <tr>
            <th class="text-left">date</th>
            <th class="text-left">company</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>2026/01/06</td>
            <td>ENSEEIHT</td>
            <td>edit</td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <v-fade-transition hide-on-leave>
        <v-card
          v-if="dialog"
          append-icon="$close"
          class="mx-auto"
          elevation="16"
          width="5000"
          title="Add visit"
          >
        
        
        </v-card>
      </v-fade-transition>
  </div>
</template>