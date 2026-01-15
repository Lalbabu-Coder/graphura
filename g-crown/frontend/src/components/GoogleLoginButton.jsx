import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";

const GoogleLoginButton = () => {
  const handleSuccess = async (credentialResponse) => {
    try {
      console.log("Google credential:", credentialResponse);

      const res = await axios.post(
        "http://localhost:3000/api/customer/auth/google-login",
        {
          token: credentialResponse.credential,
        }
      );

      console.log("Backend response:", res.data);

      localStorage.setItem("token", res.data.token);

      // redirect after login
      window.location.href = "/profile";
    } catch (error) {
      console.error("Google login failed:", error);
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => console.log("Google Login Error")}
      />
    </div>
  );
};

export default GoogleLoginButton;
