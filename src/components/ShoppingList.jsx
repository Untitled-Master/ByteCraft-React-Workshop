function ShoppingList() {
  const items = [
    { id: 1, name: 'Milk' },
    { id: 2, name: 'Bread' },
    { id: 3, name: 'Eggs' },
  ];

  return (
    <div>
      <h2>Shopping List</h2>
      <ul>
        {items.map(item => (
          // Each list item needs a unique 'key' prop!
          <li key={item.id}>
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ShoppingList;
