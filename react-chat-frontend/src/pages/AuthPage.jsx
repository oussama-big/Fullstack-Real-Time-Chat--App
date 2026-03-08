import React, { useState } from 'react';
import { authService } from '../services/authService.jsx';
import { convertToBase64 } from '../utils/fileUtils.jsx';

export const AuthPage = ({ onLoginSuccess }) => {
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authUsername, setAuthUsername] = useState("");
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [authError, setAuthError] = useState("");
  const [signupProfilePic, setSignupProfilePic] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAuthError("");
    try {
      if (isLoginMode) {
        if (!authEmail.trim() || !authPassword.trim()) throw new Error("L'email et le mot de passe sont obligatoires.");
        const userData = await authService.login(authEmail, authPassword);
        onLoginSuccess(userData);
      } else {
        if (!authEmail.trim() || !authUsername.trim() || !authPassword.trim()) throw new Error("Tous les champs texte sont obligatoires.");
        await authService.signup({ email: authEmail, username: authUsername, password: authPassword, profilePic: signupProfilePic, online: false });
        alert("Inscription réussie ! Vous pouvez vous connecter.");
        setIsLoginMode(true); setAuthPassword("");
      }
    } catch (err) { setAuthError(err.message); }
  };

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100vw', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: 'var(--pageBg)' }}>
      <div style={{ padding: '40px', backgroundColor: 'var(--sidebar)', borderRadius: '12px', boxShadow: '0 8px 24px rgba(0,0,0,0.1)', textAlign: 'center', width: '100%', maxWidth: '350px' }}>
        <h2 style={{ marginBottom: '10px', color: 'var(--text)', fontSize: '24px' }}>{isLoginMode ? "Connexion" : "Créer un compte"}</h2>
        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="Adresse Email" value={authEmail} onChange={(e) => setAuthEmail(e.target.value)} style={{ width: '100%', padding: '14px', marginBottom: '15px', borderRadius: '8px', border: '1px solid var(--sidebarBorder)', backgroundColor: 'var(--inputBg)', color: 'var(--text)', boxSizing: 'border-box', outline: 'none' }} />
          {!isLoginMode && <input type="text" placeholder="Pseudo" value={authUsername} onChange={(e) => setAuthUsername(e.target.value)} style={{ width: '100%', padding: '14px', marginBottom: '15px', borderRadius: '8px', border: '1px solid var(--sidebarBorder)', backgroundColor: 'var(--inputBg)', color: 'var(--text)', boxSizing: 'border-box', outline: 'none' }} />}
          <input type="password" placeholder="Mot de passe" value={authPassword} onChange={(e) => setAuthPassword(e.target.value)} style={{ width: '100%', padding: '14px', marginBottom: '15px', borderRadius: '8px', border: '1px solid var(--sidebarBorder)', backgroundColor: 'var(--inputBg)', color: 'var(--text)', boxSizing: 'border-box', outline: 'none' }} />
          {!isLoginMode && (
            <div style={{ marginBottom: '15px', textAlign: 'left' }}>
              <label style={{ fontSize: '12px', color: 'var(--textMuted)', fontWeight: 'bold' }}>Photo de profil</label>
              <input type="file" accept="image/*" onChange={async (e) => setSignupProfilePic(await convertToBase64(e.target.files[0]))} style={{ width: '100%', marginTop: '5px', fontSize: '14px', color: 'var(--text)' }} />
            </div>
          )}
          {authError && <div style={{ color: 'red', fontSize: '13px', marginBottom: '15px', textAlign: 'left' }}>{authError}</div>}
          <button type="submit" style={{ width: '100%', padding: '14px', backgroundColor: isLoginMode ? '#007bff' : '#28a745', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>{isLoginMode ? "Se connecter" : "S'inscrire"}</button>
        </form>
        <div style={{ marginTop: '20px', fontSize: '14px', color: 'var(--textMuted)' }}>
          {isLoginMode ? "Pas encore de compte ? " : "Déjà un compte ? "}
          <span onClick={() => { setIsLoginMode(!isLoginMode); setAuthError(""); }} style={{ color: '#007bff', cursor: 'pointer', fontWeight: 'bold', textDecoration: 'underline' }}>{isLoginMode ? "S'inscrire" : "Se connecter"}</span>
        </div>
      </div>
    </div>
  );
};
