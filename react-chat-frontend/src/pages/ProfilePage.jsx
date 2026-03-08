import React, { useState } from 'react';
import { userService } from '../services/userService.jsx';
import { convertToBase64 } from '../utils/fileUtils.jsx';

export const ProfilePage = ({ currentUser, onSave, onCancel }) => {
  const [email, setEmail] = useState(currentUser?.email || "");
  const [profilePic, setProfilePic] = useState(currentUser?.profilePic || "");

  const handleSave = async () => {
    try {
      await userService.updateProfile(currentUser.username, { email, profilePic });
      alert("Profil sauvegardé !");
      onSave({ ...currentUser, email, profilePic });
    } catch (err) { 
        console.error(err);
        alert("Erreur lors de la sauvegarde."); }
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: 'var(--pageBg)', alignItems: 'center', padding: '50px' }}>
      <div style={{ backgroundColor: 'var(--sidebar)', padding: '40px', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', width: '100%', maxWidth: '400px', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--text)', marginBottom: '30px' }}>Modifier le Profil</h2>
        <div style={{ marginBottom: '25px', position: 'relative', display: 'inline-block' }}>
          {profilePic ? ( <img src={profilePic} alt="Profil" style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #00a884' }} />
          ) : ( <div style={{ width: '120px', height: '120px', borderRadius: '50%', backgroundColor: '#007bff', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', fontSize: '40px' }}>{currentUser?.username?.charAt(0).toUpperCase()}</div> )}
          <label htmlFor="profile-pic-upload" style={{ position: 'absolute', bottom: '0', right: '0', backgroundColor: '#00a884', color: 'white', width: '35px', height: '35px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', border: '2px solid white' }}>📷</label>
          <input type="file" id="profile-pic-upload" accept="image/*" style={{ display: 'none' }} onChange={async (e) => setProfilePic(await convertToBase64(e.target.files[0]))} />
        </div>
        <div style={{ textAlign: 'left', marginBottom: '15px' }}>
          <label style={{ fontSize: '13px', color: 'var(--textMuted)', fontWeight: 'bold' }}>Pseudo</label>
          <input type="text" value={currentUser?.username || ""} disabled style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--sidebarBorder)', backgroundColor: 'var(--inputArea)', color: 'var(--textMuted)', marginTop: '5px', boxSizing: 'border-box' }} />
        </div>
        <div style={{ textAlign: 'left', marginBottom: '25px' }}>
          <label style={{ fontSize: '13px', color: 'var(--textMuted)', fontWeight: 'bold' }}>Adresse Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--sidebarBorder)', backgroundColor: 'var(--inputBg)', color: 'var(--text)', marginTop: '5px', boxSizing: 'border-box', outline: 'none' }} />
        </div>
        <button onClick={handleSave} style={{ width: '100%', padding: '14px', backgroundColor: '#00a884', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold', marginBottom: '10px' }}>Sauvegarder</button>
        <button onClick={onCancel} style={{ width: '100%', padding: '14px', backgroundColor: 'transparent', color: 'var(--textMuted)', border: '1px solid var(--sidebarBorder)', borderRadius: '8px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>Retour</button>
      </div>
    </div>
  );
};