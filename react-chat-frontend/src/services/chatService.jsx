export const chatService = {
  getHistory: async (username, selectedContact) => {
    const endpoint = selectedContact === "Global" 
      ? 'http://localhost:8080/api/chat/history/global'
      : `http://localhost:8080/api/chat/history/private/${username}/${selectedContact}`;
    const response = await fetch(endpoint);
    if (!response.ok) throw new Error("Erreur historique");
    return response.json();
  }
};