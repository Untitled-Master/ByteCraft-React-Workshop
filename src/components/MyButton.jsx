function MyButton({ message }) {
  function showAlert(msg) {
    alert(msg);
  }

  return (
    <button onClick={() => showAlert(message)}>
      Show Message
    </button>
  );
}

export default MyButton;
