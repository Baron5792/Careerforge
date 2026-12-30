import { createContext, useContext } from "react";
import { GoogleLogin } from "@react-oauth/google";
export const GoogleEnabled = createContext(false);
export function GoogleButton() {
  return (
    <div className="google">
      {useContext(GoogleEnabled) ? (
        <GoogleLogin
          shape="pill"
          theme="filled_black"
          onSuccess={() => {
            /* Connect your backend here. */
          }}
        />
      ) : (
        <button type="button" disabled title="Google sign-in is not configured">
          <b>G</b> Continue with Google
        </button>
      )}
    </div>
  );
}
