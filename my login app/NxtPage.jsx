

function NxtPage({ user }) {
  return (
    <div className="nxt-page">
      <h1>Welcome, {user.email}!</h1>
      <p>You have successfully logged in.</p>
    </div>
  );
}

export default NxtPage;
