<template>
  <div>
    <h2>User List</h2>

    <table border="1">
      <tr>
        <th>Name</th>
        <th>Email</th>
        <th>Mobile</th>
        <th>Actions</th>
      </tr>

      <tr v-for="user in users" :key="user.id">
        <td>{{ user.fullName }}</td>
        <td>{{ user.email }}</td>
        <td>{{ user.mobile }}</td>

        <td>
          <button @click="$emit('edit-user', user)">Edit</button>
          <button @click="handleDelete(user.id)">Delete</button>
        </td>
      </tr>
    </table>
  </div>
</template>

<script>
import { deleteUser } from "../services/userService";

export default {
  props: ["users", "refreshUsers"],

  methods: {
    async handleDelete(id) {
      try {
        await deleteUser(id);
        this.refreshUsers();
      } catch (e) {
        alert(e.message);
      }
    }
  }
};
</script>