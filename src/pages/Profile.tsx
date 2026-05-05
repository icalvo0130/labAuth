import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { authService } from "../firebase/firebaseConfig";
import { useNavigate } from "react-router-dom";

export const Profile = () => {
  const context = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut(authService);
      navigate("/login");
    } catch (err) {
      console.error("Sign out failed:", err);
    }
  };

  return (
    <>
      <h1>Profile</h1>
      <p>Email: {context?.user?.email}</p>
      <p>UID: {context?.user?.uid}</p>
      <button onClick={handleSignOut}>Sign out</button>
    </>
  );
};