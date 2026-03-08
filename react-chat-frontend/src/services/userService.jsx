export const userService = {
  getAllUsers: async () => {
    const response = await fetch('http://localhost:8080/api/users');
    if (!response.ok) throw new Error("Erreur récupération utilisateurs");
    return response.json();
  },
  updateProfile: async (username, data) => {
    const response = await fetch(`http://localhost:8080/api/users/${username}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error("Erreur sauvegarde profil");
    return response;
  }
};