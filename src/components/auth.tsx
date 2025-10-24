import { FC, useState } from "react";
import Signup from "./signup";
import WebLogin from "./login";

type Props = {
  onClose: () => void;
  inlineWindow?: boolean;
};

const Auth: FC<Props> = ({ onClose, inlineWindow }) => {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(true);

  return (
    <>
      {showSignup && (
        <Signup
          inlineWindow={inlineWindow}
          onClose={onClose}
          onShowLogin={() => {
            setShowLogin(true);
            setShowSignup(false);
          }}
        />
      )}
      {showLogin && (
        <WebLogin
          inlineWindow={inlineWindow}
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
