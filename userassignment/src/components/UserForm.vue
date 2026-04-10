<template>
  <div>
    <h2>{{ isEdit ? "Update User" : "Register User" }}</h2>

    <form @submit.prevent="handleSubmit">
      
      <input v-model="user.fullName" placeholder="Full Name" />
      <p v-if="errors.fullName" class="error">{{ errors.fullName }}</p>

      <input v-model="user.email" placeholder="Email" />
      <p v-if="errors.email" class="error">{{ errors.email }}</p>

      <input v-model="user.mobile" placeholder="Mobile Number" />
      <p v-if="errors.mobile" class="error">{{ errors.mobile }}</p>

      <input type="password" v-model="user.password" placeholder="Password" />
      <p v-if="errors.password" class="error">{{ errors.password }}</p>

      <input type="date" v-model="user.dob" />

      <button type="submit">
        {{ isEdit ? "Update" : "Register" }}
      </button>
    </form>
  </div>
</template>

<script>
import { createUser, updateUser } from "../services/userService";

export default {
  props: ["selectedUser", "refreshUsers"],

  data() {
    return {
      user: {
        fullName: "",
        email: "",
        mobile: "",
        password: "",
        dob: ""
      },
      errors: {},
      isEdit: false
    };
  },

  watch: {
    selectedUser(newVal) {
      if (newVal) {
        this.user = { ...newVal };
        this.isEdit = true;
      }
    }
  },

  methods: {
    validate() {
      this.errors = {};

      if (!this.user.fullName)
        this.errors.fullName = "Full Name is required";

      if (!this.user.email)
        this.errors.email = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(this.user.email))
        this.errors.email = "Invalid email format";

      if (!this.user.mobile)
        this.errors.mobile = "Mobile is required";
      else if (!/^[0-9]{10}$/.test(this.user.mobile))
        this.errors.mobile = "Mobile must be 10 digits";

      if (!this.user.password)
        this.errors.password = "Password is required";

      return Object.keys(this.errors).length === 0;
    },

    async handleSubmit() {
      if (!this.validate()) return;

      try {
        if (this.isEdit) {
          await updateUser(this.user.id, this.user);
        } else {
          await createUser(this.user);
        }

        this.resetForm();
        this.refreshUsers();
      } catch (e) {
        alert(e.message);
      }
    },

    resetForm() {
      this.user = {
        fullName: "",
        email: "",
        mobile: "",
        password: "",
        dob: ""
      };
      this.isEdit = false;
    }
  }
};
</script>
<style>
body {
  font-family: Arial, sans-serif;
}

form {
  background-color: #f9fafb;
  padding: 20px;
  width: 320px;
  border: 1px solid #ddd;
  border-radius: 6px;
}

input {
  display: block;
  width: 100%;
  padding: 8px;
  margin: 10px 0 4px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

input:focus {
  border-color: #4a90e2;
  outline: none;
}

button {
  margin-top: 12px;
  padding: 8px;
  width: 100%;
  background-color: #4a90e2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #357abd;
}

.error {
  color: #d93025;
  font-size: 12px;
  margin-bottom: 6px;
}

.errorInput {
  border: 1px solid #d93025;
}
</style>