<template>
  <div>
    <h2>Login</h2>
    <span>login</span> <input v-model="login">
    <span>password</span> <input v-model="password" type="password">
    <button @click="onLogin">Login</button>
    <br>
    <br>
    <p v-if="showError" style="color:red">Login ou mot de passe incorrect</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useShopStore } from '@/stores/shop.js'

const login = ref('')
const password = ref('')
const showError = ref(false)
const shopStore = useShopStore()
const router = useRouter()

async function onLogin() {
  showError.value = false
  const success = await shopStore.shopLogin({
    login: login.value,
    password: password.value
  })

  if (success) {
    router.push('/shop/buy')
  }
  else {
    showError.value = true
  }
}
</script>