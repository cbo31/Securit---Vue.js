<script setup>
  import { ref } from "vue"
  import router from '/src/router'
  import inputEmail from "/lib/state.mjs"

  const email = inputEmail;
  const isError = ref(false);

  async function handleEmail() {
    console.log('email :', email.value);
    const res = await fetch("/api/check_forgotten_pwd", {
      method: "POST",
      headers: {
        'Content-Type' : "application/json",
      },
      body: JSON.stringify({
        email: email.value,
      }),
    });

    if ( res.status === 200 ) {
      router.push('/forgotten_password_verify');
    } else if ( res.status === 403 ) {
      isError.value = true;
      setTimeout( () => { isError.value = false }, 3000);
    }
  }
</script>

<template>
  <div class="bloc">
    <img src="/src/assets/logo.png" class="logo"/>

    <div class="warning" v-if="isError"> 
      adresse mail incohérente
    </div>

    <form @submit.prevent="handleEmail">
      <p>mot de passe oublié ?</p>
      <p class="description">entrez votre adresse email pour pouvoir réinitialiser votre mot de passe</p>

      <label>email</label>
      <input type="text" placeholder="ex : securit@gmail.com" v-model="email" required>
      <br>

      <button type="submit">continuer</button>
    </form>
  </div>
</template>