const profileStore = new Map();

export const upsertProfile = (userId, profile) => {
  if (!userId) {
    return null;
  }
  const snapshot = {
    ...profile,
    updatedAt: new Date().toISOString(),
  };
  profileStore.set(userId, snapshot);
  return snapshot;
};

export const getProfile = (userId) => {
  if (!userId) {
    return null;
  }
  return profileStore.get(userId) || null;
};
