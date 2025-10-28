<template>
  <main class="tickets">
    <header class="tickets-header">
      <h1>🎟️ Ticket Management</h1>
      <router-link to="/dashboard" class="back-btn">← Back to Dashboard</router-link>
    </header>

    <!-- Ticket Creation Form -->
    <form class="ticket-form" @submit.prevent="handleSubmit">
      <h2>{{ editMode ? "Edit Ticket" : "Create New Ticket" }}</h2>
      <div class="form-group">
        <label for="title">Title</label>
        <input v-model="form.title" id="title" type="text" required />
        <small v-if="errors.title" class="error">{{ errors.title }}</small>
      </div>

      <div class="form-group">
        <label for="status">Status</label>
        <select v-model="form.status" id="status" required>
          <option value="" disabled>Select status</option>
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="closed">Closed</option>
        </select>
        <small v-if="errors.status" class="error">{{ errors.status }}</small>
      </div>

      <div class="form-group">
        <label for="description">Description</label>
        <textarea v-model="form.description" id="description" rows="3"></textarea>
      </div>

      <button type="submit" class="btn-submit">
        {{ editMode ? "Update Ticket" : "Add Ticket" }}
      </button>
    </form>

    <!-- Ticket List -->
    <section class="ticket-list">
      <h2>All Tickets</h2>
      <div v-if="tickets.length === 0" class="no-tickets">
        No tickets available. Create one above!
      </div>

      <div v-for="ticket in tickets" :key="ticket.id" class="ticket-card" :class="ticket.status">
        <h3>{{ ticket.title }}</h3>
        <p>{{ ticket.description }}</p>
        <span class="status">{{ formatStatus(ticket.status) }}</span>

        <div class="ticket-actions">
          <button @click="editTicket(ticket)" class="edit-btn">Edit</button>
          <button @click="deleteTicket(ticket.id)" class="delete-btn">Delete</button>
        </div>
      </div>
    </section>
  </main>
</template>

<script>
export default {
  name: "TicketsView",
  data() {
    return {
      form: {
        id: null,
        title: "",
        status: "",
        description: "",
      },
      errors: {},
      tickets: [],
      editMode: false,
    };
  },
  mounted() {
    // Protect route: redirect if no session
    const session = localStorage.getItem("ticketapp_session");
    if (!session) {
      this.$router.push("/auth/login");
    }

    // Load tickets from localStorage
    const savedTickets = JSON.parse(localStorage.getItem("tickets")) || [];
    this.tickets = savedTickets;
  },
  methods: {
    validateForm() {
      this.errors = {};
      if (!this.form.title.trim()) {
        this.errors.title = "Title is required.";
      }
      if (!["open", "in_progress", "closed"].includes(this.form.status)) {
        this.errors.status = "Status must be 'open', 'in_progress', or 'closed'.";
      }
      return Object.keys(this.errors).length === 0;
    },
    handleSubmit() {
      if (!this.validateForm()) return;

      if (this.editMode) {
        // Update existing ticket
        const index = this.tickets.findIndex((t) => t.id === this.form.id);
        this.tickets.splice(index, 1, { ...this.form });
        this.editMode = false;
      } else {
        // Create new ticket
        const newTicket = {
          id: Date.now(),
          ...this.form,
        };
        this.tickets.push(newTicket);
      }

      localStorage.setItem("tickets", JSON.stringify(this.tickets));
      this.resetForm();
      alert("✅ Ticket saved successfully!");
    },
    editTicket(ticket) {
      this.form = { ...ticket };
      this.editMode = true;
    },
    deleteTicket(id) {
      if (confirm("Are you sure you want to delete this ticket?")) {
        this.tickets = this.tickets.filter((t) => t.id !== id);
        localStorage.setItem("tickets", JSON.stringify(this.tickets));
      }
    },
    resetForm() {
      this.form = { id: null, title: "", status: "", description: "" };
      this.errors = {};
    },
    formatStatus(status) {
      if (status === "open") return "🟢 Open";
      if (status === "in_progress") return "🟡 In Progress";
      if (status === "closed") return "⚪ Closed";
      return "";
    },
  },
};
</script>

<style scoped>
.tickets {
  max-width: 1440px;
  margin: 0 auto;
  padding: 2rem;
}

.tickets-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.back-btn {
  text-decoration: none;
  color: #2563eb;
  font-weight: 500;
}

.ticket-form {
  margin: 2rem 0;
  background: #fff;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.form-group {
  margin-bottom: 1rem;
}

label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.3rem;
}

input, select, textarea {
  width: 100%;
  padding: 0.7rem;
  border: 1px solid #ccc;
  border-radius: 6px;
}

.error {
  color: #e53e3e;
  font-size: 0.85rem;
}

.btn-submit {
  background: #2563eb;
  color: white;
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.ticket-list {
  margin-top: 3rem;
}

.ticket-card {
  background: #fff;
  padding: 1rem;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  margin-bottom: 1rem;
  position: relative;
}

.ticket-card.open {
  border-left: 5px solid #38a169;
}

.ticket-card.in_progress {
  border-left: 5px solid #d69e2e;
}

.ticket-card.closed {
  border-left: 5px solid #718096;
}

.status {
  font-weight: bold;
  display: block;
  margin: 0.5rem 0;
}

.ticket-actions {
  display: flex;
  gap: 1rem;
}

.edit-btn, .delete-btn {
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
}

.edit-btn {
  background: #2563eb;
  color: white;
}

.delete-btn {
  background: #e53e3e;
  color: white;
}
</style>
