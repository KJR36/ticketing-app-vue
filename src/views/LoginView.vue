<template>
  <div class="auth-container">
    <div class="auth-card">
      <h2>Welcome Back</h2>
      <p>Login to your TicketFlow account</p>

      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="email">Email</label>
          <input v-model="email" type="email" id="email" placeholder="Enter your email" required />
          <small v-if="errors.email" class="error">{{ errors.email }}</small>
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input v-model="password" type="password" id="password" placeholder="Enter your password" required />
          <small v-if="errors.password" class="error">{{ errors.password }}</small>
        </div>

        <button type="submit" class="btn primary">Login</button>
      </form>

      <p class="switch-link">
        Don’t have an account? <router-link to="/signup">Sign up here</router-link>
      </p>

      <p v-if="toastMessage" class="toast">{{ toastMessage }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const email = ref("");
const password = ref("");
const errors = ref({});
const toastMessage = ref("");

const handleLogin = () => {
  errors.value = {};
  toastMessage.value = "";

  if (!email.value.includes("@")) {
    errors.value.email = "Please enter a valid email.";
  }
  if (password.value.length < 6) {
    errors.value.password = "Password must be at least 6 characters.";
  }

  if (Object.keys(errors.value).length > 0) return;

  // Mock authentication
  const storedUser = JSON.parse(localStorage.getItem("ticketapp_user"));
  if (storedUser && storedUser.email === email.value && storedUser.password === password.value) {
    localStorage.setItem("ticketapp_session", "mock-session-token");
    router.push("/dashboard");
  } else {
    toastMessage.value = "Invalid email or password.";
  }
};
</script>

<style scoped>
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

h2 {
  margin-bottom: 10px;
  color: #111827;
}

p {
  color: #6b7280;
}

.form-group {
  margin-top: 20px;
  text-align: left;
}

label {
  font-weight: 500;
  display: block;
  margin-bottom: 5px;
}

input {
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #d1d5db;
  outline: none;
  transition: border-color 0.2s;
}

input:focus {
  border-color: #4f46e5;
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
  transition: 0.3s;
}

.btn:hover {
  background-color: #4338ca;
}

.switch-link {
  margin-top: 20px;
}

.error {
  color: red;
  font-size: 0.85rem;
}

.toast {
  margin-top: 20px;
  background: #fee2e2;
  color: #b91c1c;
  padding: 10px;
  border-radius: 8px;
}
</style>
