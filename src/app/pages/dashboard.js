// pages/dashboard.js
import { useSession } from 'next-auth/react';

const Dashboard = () => {
  const { data: session } = useSession();

  if (!session) {
    return (
      <div>
        <h1>You need to sign in first!</h1>
        <a href="/signin">Go to SignIn</a>
      </div>
    );
  }

  return (
    <div>
      <h1>Welcome to your Dashboard, {session.user.name}!</h1>
      <img src={session.user.image} alt="Profile" />
    </div>
  );
};

export default Dashboard;
