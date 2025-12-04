import React, { useState } from 'react';
import { X, Check, Camera, User } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onSave: (profile: UserProfile) => void;
}

const AVATAR_PRESETS = [
  { type: 'EMOJI', avatar: '🦊', gradient: 'from-orange-400 to-red-500' },
  { type: 'EMOJI', avatar: '👽', gradient: 'from-green-400 to-emerald-600' },
  { type: 'EMOJI', avatar: '🤖', gradient: 'from-blue-400 to-cyan-500' },
  { type: 'EMOJI', avatar: '🦄', gradient: 'from-pink-400 to-purple-500' },
  { type: 'EMOJI', avatar: '😎', gradient: 'from-yellow-400 to-orange-500' },
  { type: 'EMOJI', avatar: '👾', gradient: 'from-purple-500 to-indigo-600' },
  { type: 'EMOJI', avatar: '💀', gradient: 'from-gray-400 to-gray-600' },
  { type: 'IMAGE', avatar: 'https://picsum.photos/100/100', gradient: '' },
];

const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose, profile, onSave }) => {
  const [name, setName] = useState(profile.name);
  const [selectedAvatar, setSelectedAvatar] = useState<Partial<UserProfile>>({
    avatar: profile.avatar,
    type: profile.type,
    gradient: profile.gradient
  });

  if (!isOpen) return null;

  const handleSave = () => {
    onSave({
      ...profile,
      name,
      avatar: selectedAvatar.avatar!,
      type: selectedAvatar.type as any,
      gradient: selectedAvatar.gradient
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 p-4">
      <div className="w-full max-w-md bg-vibe-bg rounded-[2rem] shadow-2xl border border-vibe-border flex flex-col relative overflow-hidden">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-vibe-border/50 bg-vibe-panel/50">
          <h2 className="text-xl font-bold text-vibe-text">Edit Profile</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-vibe-panel text-vibe-textMuted transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          
          {/* Avatar Preview & Selection */}
          <div className="flex flex-col items-center gap-6">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center shadow-glow ring-4 ring-vibe-panel overflow-hidden relative ${selectedAvatar.gradient ? `bg-gradient-to-br ${selectedAvatar.gradient}` : 'bg-vibe-panel'}`}>
               {selectedAvatar.type === 'IMAGE' ? (
                 <img src={selectedAvatar.avatar} alt="Avatar" className="w-full h-full object-cover" />
               ) : (
                 <span className="text-4xl animate-bounce-slow">{selectedAvatar.avatar}</span>
               )}
               <div className="absolute inset-0 bg-black/20" />
            </div>

            <div className="grid grid-cols-4 gap-3 w-full">
                {AVATAR_PRESETS.map((p, i) => (
                    <button
                        key={i}
                        onClick={() => setSelectedAvatar({ avatar: p.avatar, type: p.type as any, gradient: p.gradient })}
                        className={`aspect-square rounded-xl flex items-center justify-center text-xl transition-all border-2 ${
                            selectedAvatar.avatar === p.avatar 
                                ? 'border-vibe-accent scale-110 shadow-lg' 
                                : 'border-transparent hover:bg-vibe-panel/50 opacity-70 hover:opacity-100'
                        } ${p.gradient ? `bg-gradient-to-br ${p.gradient}` : 'bg-vibe-panel'}`}
                    >
                        {p.type === 'IMAGE' ? (
                             <img src={p.avatar} alt="Opt" className="w-full h-full object-cover rounded-lg" />
                        ) : (
                            <span>{p.avatar}</span>
                        )}
                    </button>
                ))}
            </div>
          </div>

          {/* Name Input */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-vibe-textMuted uppercase ml-1">Display Name</label>
            <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-vibe-textMuted" size={18} />
                <input 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-vibe-panel border border-vibe-border rounded-xl pl-11 pr-4 py-3 text-vibe-text focus:outline-none focus:border-vibe-accent focus:ring-1 focus:ring-vibe-accent font-medium"
                    placeholder="Enter your name"
                />
            </div>
          </div>

          <button
            onClick={handleSave}
            className="w-full py-4 bg-vibe-accent text-white font-bold rounded-xl shadow-glow active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4"
          >
            <Check size={20} />
            Save Profile
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProfileModal;