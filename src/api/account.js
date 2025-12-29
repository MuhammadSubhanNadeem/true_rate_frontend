import { getDeviceDetails } from "@/helper/getDeviceDetails.helper";
import { apiFetch } from "./config";

//
export const registerProfile = async (registrationData) => {
  let deviceData = await getDeviceDetails();
  registrationData.device = deviceData;
  // console.log(registrationData);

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
//forgotPassword
export const forgotPassword = async (loginData) => {
  let deviceData = await getDeviceDetails();
  loginData.device = deviceData;
  return apiFetch("/auth/password-reset", {
    method: "POST",
    body: JSON.stringify(loginData),
  });
};
//forgotPasswordVerify
export const forgotPasswordVerify = async (token) => {
  return apiFetch("/auth/password-reset/verify", {
    method: "POST",
    body: JSON.stringify({ token }),
  });
};
//forgotPasswordVerify
export const forgotPasswordConfirm = async (loginData) => {
  let deviceData = await getDeviceDetails();
  loginData.device = deviceData;
  // console.log(loginData);

  return apiFetch("/auth/password-reset/confirm", {
    method: "POST",
    body: JSON.stringify(loginData),
  });
};
// auth_me
export const authMe = async (access_token) => {
  if (!access_token) throw new Error("No access token provided");
  return apiFetch("/auth/me", {
    headers: {
      authorization: `Bearer ${access_token}`,
    },
  });
};
// refresh_token
export const refreshToken = async (refresh_token) => {
  if (!refresh_token) throw new Error("No refresh token provided");
  let device = await getDeviceDetails();
  return apiFetch("/auth/refresh", {
    method: "POST",
    body: JSON.stringify({ refresh_token, device }),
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
export const updateProfile = async (access_token, profileData) => {
  return apiFetch("/account", {
    method: "PUT",
    body: JSON.stringify(profileData),
    headers: {
      authorization: `Bearer ${access_token}`,
    },
  });
};

// Change password
export const changePassword = async (
  access_token,
  currentPassword,
  newPassword
) => {
  try {
    // console.log(access_token);

    return await apiFetch("/account/password", {
      method: "POST",
      headers: {
        authorization: `Bearer ${access_token}`,
      },
      body: JSON.stringify({
        current_password: currentPassword,
        new_password: newPassword,
      }),
    });
  } catch (err) {
    // apiFetch calls response.json(); a 204 No Content will throw a SyntaxError when parsing JSON.
    // Treat that as success (204 processed) and return a status marker.
    if (err instanceof SyntaxError) {
      return { status: 204 };
    }
    throw err;
  }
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
export const toggle2FA = async (
  access_token,
  enabled,
  otpCode = null,
  secret = null
) => {
  return apiFetch("/account/2fa", {
    method: "POST",
    headers: {
      authorization: `Bearer ${access_token}`,
    },
    body: JSON.stringify({ enabled, otp_code: otpCode, secret }),
  });
};

// Connect Stripe
export const connectStripe = async (
  access_token,
  authorizationCode,
  state = null
) => {
  return apiFetch("/account/stripe/connect", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${access_token}`,
    },
    body: JSON.stringify({ authorization_code: authorizationCode, state }),
  });
};
// Stripe Onboard
export const stripeOnboard = async (
  access_token,
  return_url,
  refresh_url = ""
) => {
  return apiFetch("/account/stripe/onboard", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      authorization: `Bearer ${access_token}`,
    },
    body: JSON.stringify({ return_url, refresh_url }),
  });
};

// Disconnect Stripe
export const disconnectStripe = async (access_token, authorization_code) => {
  return apiFetch("/account/stripe/disconnect", {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${access_token}`,
    },
    body: JSON.stringify({ authorization_code }),
  });
};
