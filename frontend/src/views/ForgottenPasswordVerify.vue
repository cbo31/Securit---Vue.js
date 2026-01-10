<script setup>
import { ref } from 'vue'
import router from '/src/router'
import inputEmail from '/lib/state.mjs'

const email = inputEmail.value;
const code = ref();
const isError = ref(false);
const isCookie = ref(false);

async function handleForgottenPwdVerify() {
  const res = await fetch("/api/check_forgotten_pwd_verify", {
    method: "POST",
    headers: {
      'Content-Type' : "application/json",
    },
    body: JSON.stringify({
      code: code.value,
      email,
    }),
  });

  if ( res.status === 200 ) {
      router.push('/reset_password');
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

    <form @submit.prevent="handleForgottenPwdVerify">
      <p class="description">rentrez le code envoyé par mail pour verifier votre adresse email</p>

      <label>code</label>
      <input type="text" placeholder="ex : 12345" v-model="code" required>
      <br>

      <button type="submit">continuer</button>
    </form>
  </div>
</template>
