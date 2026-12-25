import { auth } from "./firebase-config";

export const onAuthStateChangedListener = (callback) => {
  if (!auth) {
    callback(null);
    return () => {};
  }
  return auth.onAuthStateChanged((user) => {
    callback(user);
  });
};
