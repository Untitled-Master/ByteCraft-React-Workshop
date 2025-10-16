function StyledText() {
  const myStyle = {
    color: 'darkgreen',
    fontSize: '20px',
    fontWeight: 'bold',
    border: '1px solid lightgreen',
    padding: '10px'
  };

  return (
    <p style={myStyle}>
      This text is styled with inline JavaScript!
    </p>
  );
}

export default StyledText;
