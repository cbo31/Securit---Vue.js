<script setup>
  import { ref } from "vue"
  import router from '/src/router'
  import inputEmail from "/lib/state.mjs"

  const code = ref();
  const email = inputEmail.value;
  const isError = ref(false);
  const isCookie = ref(false);

  console.log("le mail de l'utilisateur est :", email);

  async function handleConnexion() {
    const res = await fetch("/api/check_login_verify", {
      method: "POST",
      headers: {
        'Content-Type' : "application/json",
      },
      body: JSON.stringify({
        code: code.value,
        email,
      }),
    });

    const cookie = res.cookies;
    console.log("cookie : ", cookie);

    if ( res.status === 200 ) {
      router.push('/visit_list');
    } else if ( res.status === 404 ) {
      isCookie.value = true;
    } else {
      isError.value = true;
      setTimeout( () => { isError.value = false }, 2000);
    }
  }
</script>

<template>
  <div class="bloc">
    <img src="/src/assets/logo.png" class="logo"/>

    <div class="warning"> 
      <div v-if="isError"> code incorrect </div>
      <div v-if="isCookie"> code expiré </div>
    </div>

    <form @submit.prevent="handleConnexion">
      <p class="description">Vérifiez votre boite mail et rentrez le code de confirmation</p>

      <label>code</label>
      <input type="text" placeholder="ex : 12345" v-model="code" required>
      <br>

      <button type="submit">continuer</button>
    </form>
  </div>
</template>