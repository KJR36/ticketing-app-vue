<template>
  <main class="dashboard">
    <header class="dashboard-header">
      <h1>🎫 Ticket Dashboard</h1>
      <button @click="logout" class="logout-btn">Logout</button>
    </header>

    <section class="stats">
      <div class="card">
        <h2>Total Tickets</h2>
        <p>{{ totalTickets }}</p>
      </div>
      <div class="card open">
        <h2>Open</h2>
        <p>{{ openTickets }}</p>
      </div>
      <div class="card resolved">
        <h2>Resolved</h2>
        <p>{{ closedTickets }}</p>
      </div>
    </section>

    <nav class="ticket-nav">
      <router-link to="/tickets" class="ticket-btn">Manage Tickets</router-link>
    </nav>
  </main>
</template>

<script>
export default {
  name: "DashboardView",
  data() {
    return {
      totalTickets: 12,
      openTickets: 5,
      closedTickets: 7,
    };
  },
  mounted() {
    const session = localStorage.getItem("ticketapp_session");
    if (!session) {
      this.$router.push("/auth/login");
    }
  },
  methods: {
    logout() {
      localStorage.removeItem("ticketapp_session");
      this.$router.push("/auth/login");
    },
  },
};
</script>

<style scoped>
.dashboard {
  max-width: 1440px;
  margin: 0 auto;
  padding: 2rem;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logout-btn {
  background: #e63946;
  color: white;
  border: none;
  padding: 0.6rem 1rem;
  border-radius: 6px;
  cursor: pointer;
}

.stats {
  display: flex;
  gap: 1.5rem;
  margin-top: 2rem;
}

.card {
  flex: 1;
  background: #fff;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  text-align: center;
}

.card.open {
  border-top: 4px solid #38a169;
}

.card.resolved {
  border-top: 4px solid #718096;
}

.ticket-nav {
  margin-top: 3rem;
  text-align: center;
}

.ticket-btn {
  background: #2563eb;
  color: white;
  text-decoration: none;
  padding: 0.8rem 1.5rem;
  border-radius: 8px;
  font-weight: 500;
}
</style>
