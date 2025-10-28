<template>
  <div class="auth-container">
    <div class="auth-card">
      <h2>Create Account</h2>
      <p>Sign up to start managing your tickets</p>

      <form @submit.prevent="handleSignup">
        <div class="form-group">
          <label for="name">Full Name</label>
          <input v-model="name" type="text" id="name" placeholder="Your name" required />
          <small v-if="errors.name" class="error">{{ errors.name }}</small>
        </div>

        <div class="form-group">
          <label for="email">Email</label>
          <input v-model="email" type="email" id="email" placeholder="Enter your email" required />
          <small v-if="errors.email" class="error">{{ errors.email }}</small>
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input v-model="password" type="password" id="password" placeholder="Create a password" required />
          <small v-if="errors.password" class="error">{{ errors.password }}</small>
        </div>

        <button type="submit" class="btn primary">Sign Up</button>
      </form>

      <p class="switch-link">
        Already have an account? <router-link to="/login">Login here</router-link>
      </p>

      <p v-if="toastMessage" class="toast">{{ toastMessage }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const name = ref("");
const email = ref("");
const password = ref("");
const errors = ref({});
const toastMessage = ref("");

const handleSignup = () => {
  errors.value = {};
  toastMessage.value = "";

  if (name.value.length < 3) errors.value.name = "Name must be at least 3 characters.";
  if (!email.value.includes("@")) errors.value.email = "Please enter a valid email.";
  if (password.value.length < 6) errors.value.password = "Password must be at least 6 characters.";

  if (Object.keys(errors.value).length > 0) return;

  // Save user in localStorage (mock)
  const newUser = { name: name.value, email: email.value, password: password.value };
  localStorage.setItem("ticketapp_user", JSON.stringify(newUser));

  toastMessage.value = "Account created successfully!";
  setTimeout(() => router.push("/login"), 1500);
};
</script>

<style scoped>
/* reuse or duplicate LoginView styles manually if needed */
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #6366f1, #818cf8);
}
.auth-card {
  background: white;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  width: 400px;
  text-align: center;
}
.form-group {
  margin-top: 20px;
  text-align: left;
}
input {
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #d1d5db;
  outline: none;
}
.btn {
  width: 100%;
  margin-top: 20px;
  padding: 12px;
  background-color: #4f46e5;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
}
.error {
  color: red;
  font-size: 0.85rem;
}
</style>