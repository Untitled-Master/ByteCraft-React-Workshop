function Greeting({ name = "Guest", age = "unknown" }) {
  return (
    <p>Hello, {name}! You are {age} years old.</p>
  );
}

export default Greeting;
