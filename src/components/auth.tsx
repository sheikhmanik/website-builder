import { FC, useState } from "react";
import Signup from "./signup";
import WebLogin from "./login";

type Props = {
  onClose: () => void;
};

const Auth: FC<Props> = ({ onClose }) => {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(true);

  return (
    <>
      {showSignup && (
        <Signup
          onClose={onClose}
          onShowLogin={() => {
            setShowLogin(true);
            setShowSignup(false);
          }}
        />
      )}
      {showLogin && (
        <WebLogin
          onClose={onClose}
          onShowSignup={() => {
            setShowSignup(true);
            setShowLogin(false);
          }}
        />
      )}
    </>
  );
};

export default Auth;
