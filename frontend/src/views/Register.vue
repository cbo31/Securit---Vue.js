<script setup>
  import { ref } from 'vue'
  import router from '/src/router'
  import inputEmail from '/lib/state.mjs'

  const email = inputEmail;
  const isError = ref(false);

  async function handleNext() {
    const res = await fetch("/api/check_email", {
      method: "POST",
      headers: {
        'Content-Type' : "application/json",
      },
      body: JSON.stringify ({
        email: email.value,
      }),
    });
    
    console.log("mail rentré :", email.value);

    if ( res.status === 200 ) {
      router.push("/register_verify");
    } else {
      isError.value = true;
    }
  }


</script>


<template>
  <div class="bloc">
    <img src="/src/assets/logo.png" class="logo"/>

    <div class="warning" v-if="isError"> 
      adresse mail déjà utilisée
    </div>

    <form @submit.prevent="handleNext">
      <p>création du compte</p>

      <label>email</label>
      <input type="text" placeholder="ex : securit@gmail.com" v-model="email" required>
      <br>

      <button type="submit">continuer</button>

      <div class="option">
        <router-link to="/">connexion</router-link>
      </div>
    </form>
  </div>
</template>


<style>
</style>