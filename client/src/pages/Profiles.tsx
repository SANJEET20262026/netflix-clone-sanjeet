import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useSession } from '../state/session';

const AVATARS = ['red', 'blue', 'yellow', 'green', 'purple'];

export function Profiles() {
  const { profiles, setProfiles, selectProfile } = useSession();
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);
  const [managing, setManaging] = useState(false);
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState(AVATARS[1]);
  const [error, setError] = useState('');

  const create = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    try {
      const data = await api.createProfile(name.trim(), avatar, false);
      setProfiles(data.profiles);
      setAdding(false);
      setName('');
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not create profile');
    }
  };

  const remove = async (id: string) => {
    try {
      const data = await api.deleteProfile(id);
      setProfiles(data.profiles);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not delete profile');
    }
  };

  return (
    <div className="profiles">
      <h1>{adding ? 'Add Profile' : "Who's watching?"}</h1>
      {error && <div className="auth-error">{error}</div>}
      {adding ? (
        <form className="profile-form" onSubmit={create}>
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Name" required maxLength={20} />
          <div className="avatar-choices">
            {AVATARS.map((option) => (
              <button
                type="button"
                key={option}
                className={`avatar-choice profile-avatar ${option}${avatar === option ? ' selected' : ''}`}
                style={{ width: 40, height: 40 }}
                onClick={() => setAvatar(option)}
                aria-label={`Avatar ${option}`}
              />
            ))}
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button type="submit" className="btn-primary" style={{ width: 140 }}>
              Continue
            </button>
            <button type="button" className="btn-ghost" onClick={() => setAdding(false)}>
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="profile-grid">
            {profiles.map((item) => (
              <button
                type="button"
                className="profile-tile"
                key={item.id}
                onClick={() => {
                  if (managing) return;
                  selectProfile(item);
                  navigate('/browse');
                }}
              >
                <span className={`profile-avatar ${item.avatar}`}>{item.name.charAt(0).toUpperCase()}</span>
                <span>{item.name}</span>
                {managing && (
                  <span
                    className="btn-ghost"
                    role="button"
                    tabIndex={0}
                    onClick={(event) => {
                      event.stopPropagation();
                      void remove(item.id);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') void remove(item.id);
                    }}
                  >
                    Delete
                  </span>
                )}
              </button>
            ))}
            {profiles.length < 5 && (
              <button type="button" className="profile-tile" onClick={() => setAdding(true)}>
                <span className="profile-avatar add">+</span>
                <span>Add Profile</span>
              </button>
            )}
          </div>
          <button type="button" className="btn-ghost" onClick={() => setManaging((value) => !value)}>
            {managing ? 'Done' : 'Manage Profiles'}
          </button>
        </>
      )}
    </div>
  );
}
