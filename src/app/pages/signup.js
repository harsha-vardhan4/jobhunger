// pages/signup.js (optional)
import { signIn } from 'next-auth/react';

const SignUp = () => {
  return (
    <div>
      <h1>Sign Up</h1>
      <button onClick={() => signIn('google')}>Sign up with Google</button>
      {/* Add other OAuth providers as needed */}
    </div>
  );
};

export default SignUp;
