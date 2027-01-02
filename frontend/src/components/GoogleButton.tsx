import { createContext, useContext } from "react";
import { GoogleLogin } from "@react-oauth/google";
export const GoogleEnabled = createContext(false);
export function GoogleButton() {
  return (
    <div className="google">
      {useContext(GoogleEnabled) ? (
        <GoogleLogin
          shape="pill"
          theme="outline"
          onSuccess={() => {
            /* Connect your backend here. */
          }}
        />
      ) : (
        <button type="button" disabled title="Google sign-in is not configured">
          <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285f4"
              d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.3h6c-.3 1.4-1.1 2.6-2.4 3.4v2.8h3.6c2.2-2 3.4-4.9 3.4-8.3Z"
            />
            <path
              fill="#34a853"
              d="M12 23c3 0 5.5-1 7.2-2.5l-3.6-2.8c-1 .7-2.2 1-3.6 1-2.9 0-5.4-2-6.3-4.6H2v2.8A11 11 0 0 0 12 23Z"
            />
            <path
              fill="#fbbc05"
              d="M5.7 14.1a7 7 0 0 1 0-4.2V7H2a11 11 0 0 0 0 10Z"
            />
            <path
              fill="#ea4335"
              d="M12 5.3c1.7 0 3.1.6 4.3 1.7l3.2-3.1A11 11 0 0 0 2 7l3.7 2.9A6.7 6.7 0 0 1 12 5.3Z"
            />
          </svg>{" "}
          Continue with Google
        </button>
      )}
    </div>
  );
}
