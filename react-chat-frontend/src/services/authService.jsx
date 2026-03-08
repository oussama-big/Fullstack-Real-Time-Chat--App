

export const authService = {
  login: async (email, password) => {
    const response = await fetch(`http://localhost:8080/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    if (!response.ok) throw new Error(await response.text() || "Identifiants incorrects.");
    return response.json();
  },
  signup: async (userData) => {
    const response = await fetch(`http://localhost:8080/api/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData)
    });
    if (!response.ok) throw new Error(await response.text() || "Erreur lors de l'inscription.");
    return response.text();
  }
};