const API_URL = "http://localhost:8085/api/user";

// its a create api
export const createUser = async (user) => {
  const res = await fetch(`${API_URL}/save`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user)
  });

  if (!res.ok) throw new Error("Create failed");
  return await res.json();
};

// Get all api
export const getUsers = async () => {
  const res = await fetch(`${API_URL}/getAllUsers`);

  if (!res.ok) throw new Error("Fetch failed");
  return await res.json();
};

// update user api
export const updateUser = async (id, user) => {
  const res = await fetch(`${API_URL}/updateUser/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user)
  });

  if (!res.ok) throw new Error("Update failed");
  return await res.json();
};

// delete user api

export const deleteUser = async (id) => {
  const res = await fetch(`${API_URL}/delete/${id}`, {
    method: "DELETE"
  });

  if (!res.ok) throw new Error("Delete failed");
};