import Navbar from "./Navbar";

function NxtPage({ user,setUser }) {
  return (
    <div>
      <Navbar user={user} setUser={setUser} />
      <div className="nxt-page">
        <h1>Welcome</h1>
        <h2> {user.email}..!</h2>
        <p>You have successfully logged in.</p>
      </div>
    </div>
  );
}

export default NxtPage;
