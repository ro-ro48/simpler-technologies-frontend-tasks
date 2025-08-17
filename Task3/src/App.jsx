import UserCard from "./UserCard";

function App() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Task 3: User Cards</h1>
      <UserCard name="Roji " email="roji@example.com" />
      <UserCard name="Raj" email="raj@example.com" />
    </div>
  );
}

export default App;
