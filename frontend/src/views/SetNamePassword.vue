<script setup>
  import { ref } from 'vue'
  import router from '/src/router'
  import inputEmail from "/lib/state.mjs"

  const email = inputEmail.value;
  const name = ref();
  const pwd = ref();
  const pwdConfirm = ref();
  const isError = ref();

  async function handleRegister() {
    const res = await fetch("/api/check_name_pwd", {
      method: "POST",
      headers: {
        'Content-Type' : "application/json",
      },
      body: JSON.stringify({
        email,
        name: name.value,
        pwd: pwd.value,
        pwdConfirm: pwdConfirm.value,
      }),
    });

    if ( res.status === 200 ) {
      router.push('/login');
    } else if ( res.status === 403 ) {
      isError.value = true;
    }
  }

</script>


<template>
  <div class="bloc">
    <img src="/src/assets/logo.png" class="logo"/>

    <div class="warning" v-if="isError"> 
      Mot de passe pas identique
    </div>

    <form @submit.prevent="handleRegister">
      <div class="email">{{ email }}</div>

      <label>nom</label>
      <input type="text" placeholder="ex : Toto" v-model="name" required>

      <label>password</label>
      <input type="password" placeholder="🔐 ********" v-model="pwd">

      <label>confirm password</label>
      <input type="password" placeholder="🔐 ********" v-model="pwdConfirm">
      <br>

      <button type="submit">créer</button>
    </form>
  </div>
</template>