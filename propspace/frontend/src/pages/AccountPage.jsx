import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateProfileRequest, changePasswordRequest } from '../services/authService';
import InputField from '../components/common/InputField';
import Button from '../components/common/Button';

export default function AccountPage() {
  const { user, updateUserInContext } = useAuth();

  const [profileForm, setProfileForm] = useState({
    profileName: user?.profileName || '',
    phone: user?.phone || '',
    avatarUrl: user?.avatarUrl || '',
  });
  const [profileStatus, setProfileStatus] = useState({ type: '', message: '' });
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '' });
  const [passwordStatus, setPasswordStatus] = useState({ type: '', message: '' });
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  const handleProfileChange = (e) => {
    setProfileForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileStatus({ type: '', message: '' });
    setIsSavingProfile(true);
    try {
      const { data } = await updateProfileRequest(profileForm);
      updateUserInContext(data.data.user);
      setProfileStatus({ type: 'success', message: 'Profile updated successfully.' });
    } catch (err) {
      setProfileStatus({
        type: 'error',
        message: err.response?.data?.message || 'Failed to update profile.',
      });
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handlePasswordChange = (e) => {
    setPasswordForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordStatus({ type: '', message: '' });

    if (passwordForm.newPassword.length < 8) {
      setPasswordStatus({ type: 'error', message: 'New password must be at least 8 characters.' });
      return;
    }

    setIsSavingPassword(true);
    try {
      await changePasswordRequest(passwordForm);
      setPasswordStatus({ type: 'success', message: 'Password updated successfully.' });
      setPasswordForm({ currentPassword: '', newPassword: '' });
    } catch (err) {
      setPasswordStatus({
        type: 'error',
        message: err.response?.data?.message || 'Failed to update password.',
      });
    } finally {
      setIsSavingPassword(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-5 py-10">
      <h1 className="font-display text-2xl font-semibold text-ink-900">Account settings</h1>
      <p className="mt-1 text-ink-400">Manage your profile information and password.</p>

      <section className="mt-8 rounded-lg border border-ink-100 bg-white p-6">
        <h2 className="font-display text-lg font-semibold text-ink-900">Profile</h2>
        <form onSubmit={handleProfileSubmit} className="mt-5 flex flex-col gap-5">
          {profileStatus.message && (
            <div
              role="status"
              className={`rounded-md px-4 py-3 text-sm ${
                profileStatus.type === 'success'
                  ? 'border border-green-200 bg-green-50 text-green-700'
                  : 'border border-red-200 bg-red-50 text-red-700'
              }`}
            >
              {profileStatus.message}
            </div>
          )}

          <InputField
            label="Display name"
            name="profileName"
            value={profileForm.profileName}
            onChange={handleProfileChange}
            placeholder="Jane Doe"
          />
          <InputField
            label="Phone number"
            name="phone"
            value={profileForm.phone}
            onChange={handleProfileChange}
            placeholder="+237 6XX XXX XXX"
          />
          <InputField
            label="Avatar URL"
            name="avatarUrl"
            value={profileForm.avatarUrl}
            onChange={handleProfileChange}
            placeholder="https://example.com/avatar.jpg"
          />

          <Button type="submit" variant="primary" isLoading={isSavingProfile} className="self-start">
            Save profile
          </Button>
        </form>
      </section>

      <section className="mt-6 rounded-lg border border-ink-100 bg-white p-6">
        <h2 className="font-display text-lg font-semibold text-ink-900">Change password</h2>
        <form onSubmit={handlePasswordSubmit} className="mt-5 flex flex-col gap-5">
          {passwordStatus.message && (
            <div
              role="status"
              className={`rounded-md px-4 py-3 text-sm ${
                passwordStatus.type === 'success'
                  ? 'border border-green-200 bg-green-50 text-green-700'
                  : 'border border-red-200 bg-red-50 text-red-700'
              }`}
            >
              {passwordStatus.message}
            </div>
          )}

          <InputField
            label="Current password"
            name="currentPassword"
            type="password"
            value={passwordForm.currentPassword}
            onChange={handlePasswordChange}
            required
          />
          <InputField
            label="New password"
            name="newPassword"
            type="password"
            value={passwordForm.newPassword}
            onChange={handlePasswordChange}
            placeholder="At least 8 characters"
            required
          />

          <Button type="submit" variant="primary" isLoading={isSavingPassword} className="self-start">
            Update password
          </Button>
        </form>
      </section>
    </div>
  );
}
