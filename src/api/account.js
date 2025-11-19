import { getDeviceDetails } from "@/helper/getDeviceDetails.helper";
import { apiFetch } from "./config";

//
export const registerProfile = async (registrationData) => {
  let deviceData = await getDeviceDetails();
  registrationData.device = deviceData;
  console.log(registrationData);

  return apiFetch("/auth/register", {
    method: "POST",
    body: JSON.stringify(registrationData),
  });
};
export const verifyEmail = async (verificationToken) => {
  return apiFetch("/auth/verify-email", {
    method: "POST",
    body: JSON.stringify(verificationToken),
  });
};
export const loginProfile = async (loginData) => {
  let deviceData = await getDeviceDetails();
  loginData.device = deviceData;
  return apiFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify(loginData),
  });
};
export const authMe = async (access_token) => {
  if (!access_token) throw new Error("No access token provided");
  return apiFetch("/auth/me", {
    headers: {
      authorization: `Bearer ${access_token}`,
    },
  });
};
// Get account profile
export const getProfile = async (access_token) => {
  return apiFetch("/account", {
    headers: {
      authorization: `Bearer ${access_token}`,
    },
  });
};

// Update account profile
export const updateProfile = async (profileData) => {
  return apiFetch("/account", {
    method: "PUT",
    body: JSON.stringify(profileData),
  });
};

// Change password
export const changePassword = async (currentPassword, newPassword) => {
  return apiFetch("/account/password", {
    method: "POST",
    body: JSON.stringify({
      current_password: currentPassword,
      new_password: newPassword,
    }),
  });
};

// Get active sessions
export const getSessions = async () => {
  return apiFetch("/account/sessions");
};

// Revoke sessions
export const revokeSessions = async (excludeSessionId = null) => {
  return apiFetch("/account/sessions/revoke", {
    method: "POST",
    body: JSON.stringify({ exclude_session_id: excludeSessionId }),
  });
};

// Toggle 2FA
export const toggle2FA = async (enabled, otpCode = null, secret = null) => {
  return apiFetch("/account/2fa", {
    method: "POST",
    body: JSON.stringify({ enabled, otp_code: otpCode, secret }),
  });
};

// Connect Stripe
export const connectStripe = async (authorizationCode, state = null) => {
  return apiFetch("/account/stripe/connect", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${authorizationCode}`,
    },
    body: JSON.stringify({ authorization_code: authorizationCode, state }),
  });
};

// Disconnect Stripe
export const disconnectStripe = async () => {
  return apiFetch("/account/stripe/disconnect", { method: "DELETE" });
};
