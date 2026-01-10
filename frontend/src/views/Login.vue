<script setup>
  import { ref } from "vue"
  import router from '/src/router'
  import inputEmail from "/lib/state.mjs"

  const email = inputEmail;
  const password = ref();
  const isError = ref(false);

  async function handleSignin() {
    const res = await fetch("/api/check_login", {
      method: "POST",
      headers: {
        'Content-Type' : "application/json",
      },
      body: JSON.stringify({
        email: email.value,
        password: password.value,
      }),
    });
    console.log(res);

    if ( res.status === 403 ) {
      isError.value = true;
      setTimeout(() => {isError.value = false} , 3000);

      console.log("l'email renvoyé par le back est :", res);
    } else if ( res.status === 200) {
      router.push('/login_verify');
    }
  }
</script>


<template>
  <div class="bloc">
    <img src="/src/assets/logo.png" class="logo"/>

    <div class="warning" v-if="isError"> 
      Email ou Mot de passe incorrect
    </div>

    <form @submit.prevent="handleSignin">
      <label>Email</label>
      <input type="text" placeholder="ex : securit@gmail.com" v-model="email" required>

      <label>Password</label>
      <input type="password" placeholder="********" v-model="password">
      <br>

      <button type="submit">Se Connecter</button>
    </form>

    <div class="option">
      <router-link to="/register">Créer un compte</router-link>
      <router-link to="/forgotten_password">Mot de passe oublié ?</router-link>
    </div>
  </div>
</template>