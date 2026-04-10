<template>
  <div>
    <UserForm
      :selectedUser="selectedUser"
      :refreshUsers="fetchUsers"
    />

    <UserTable
      :users="users"
      :refreshUsers="fetchUsers"
      @edit-user="handleEdit"
    />
  </div>
</template>

<script>
import UserForm from "./components/UserForm.vue";
import UserTable from "./components/UserTable.vue";
import { getUsers } from "./services/userService";

export default {
  components: { UserForm, UserTable },

  data() {
    return {
      users: [],
      selectedUser: null
    };
  },

  methods: {
    async fetchUsers() {
      try {
        this.users = await getUsers();
      } catch (e) {
        alert(e.message);
      }
    },

    handleEdit(user) {
      this.selectedUser = user;
    }
  },

  mounted() {
    this.fetchUsers();
  }
};
</script>