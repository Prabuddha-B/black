function App() {
  const currDate = new Date();

  return (
    <div>
      <h1>Hello, world! I am John Doe</h1>
      <h2>The time now is {currDate.toLocaleTimeString()}.</h2>
    </div>
  );
}

export default App;
