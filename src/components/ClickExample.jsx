function ClickExample() {
  function handleClick() {
    alert("Button clicked!");
  }

  return (
    <div className="p-4">
      <button
        onClick={handleClick} // Attach the function
        className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
      >
        Click Me
      </button>
    </div>
  );
}

export default ClickExample;
