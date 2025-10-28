<template>
  <section class="hero-section" data-testid="test-hero-section">
    <!-- Decorative Circle -->
    <div class="decor-circle"></div>

    <!-- Hero Content -->
    <div class="hero-container">
      <h1 class="hero-title" data-testid="test-hero-title">
        🎟️ Ticket Management App
      </h1>
      <p class="hero-subtitle" data-testid="test-hero-description">
        Manage your tickets easily — Create, Track, and Resolve in one place.
      </p>

      <div class="hero-buttons">
        <button
          class="btn-primary"
          data-testid="test-hero-login"
          @click="goToLogin"
        >
          Login
        </button>
        <button
          class="btn-secondary"
          data-testid="test-hero-get-started"
          @click="goToSignup"
        >
          Get Started
        </button>
      </div>
    </div>

    <!-- Wavy Background SVG -->
    <div class="hero-wave">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          fill="#4f46e5"
          fill-opacity="1"
          d="M0,160L80,154.7C160,149,320,139,480,154.7C640,171,800,213,960,229.3C1120,245,1280,235,1360,229.3L1440,224V320H0Z"
        ></path>
      </svg>
    </div>
  </section>
</template>

<script setup>
import { useRouter } from "vue-router";
const router = useRouter();

function goToLogin() {
  router.push("/login");
}

function goToSignup() {
  router.push("/signup");
}
</script>

<style scoped>
.hero-section {
  position: relative;
  overflow: hidden;
  text-align: center;
  padding: 6rem 1rem;
  background: linear-gradient(135deg, #6366f1, #4f46e5);
  color: white;
  max-width: 1440px;
  margin: 0 auto;
  border-radius: 0 0 50px 50px;
}

.hero-container {
  position: relative;
  z-index: 2;
}

.hero-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.hero-subtitle {
  font-size: 1.2rem;
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.hero-buttons {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.btn-primary,
.btn-secondary {
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  border-radius: 25px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-primary {
  background-color: white;
  color: #4f46e5;
  font-weight: 600;
}

.btn-secondary {
  background-color: transparent;
  color: white;
  border: 2px solid white;
}

.btn-primary:hover {
  background-color: #f3f4f6;
}

.btn-secondary:hover {
  background-color: white;
  color: #4f46e5;
}

/* Decorative Circle */
.decor-circle {
  position: absolute;
  top: -80px;
  right: -80px;
  width: 200px;
  height: 200px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  z-index: 1;
}

/* Wavy SVG Background */
.hero-wave {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 150px;
  z-index: 1;
}

.hero-wave svg {
  display: block;
  width: 100%;
  height: 100%;
}

/* Responsive */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }
  .hero-buttons {
    flex-direction: column;
  }
}
</style>
