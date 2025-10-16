import Card from "./components/card";
import StyledText from "./components/StyledText";
import Greeting from "./components/Greeting";
import Greeting2 from "./components/Greeting2";
import GreetingTernary from "./components/GreetingTernary";
import SalesCard from "./components/SalesCard";
import ShoppingList from "./components/ShoppingList";
import ClickExample from "./components/ClickExample";
import MyButton from "./components/MyButton";


function App() {
  return (
    <>
      <StyledText />
      <Card />
      <Greeting name="Alice" age={30} />
      <Greeting name="Bob" /> {/* age missing → uses default */}
      <Greeting /> {/* both missing → uses defaults */}
      <Greeting2 isLoggedIn={true} />
      <Greeting2 isLoggedIn={false} />
      <GreetingTernary isLoggedIn={true} />
      <GreetingTernary isLoggedIn={false} />
      <SalesCard name="Laptop" price="$999" available={true} />
      <SalesCard name="Smartphone" price="$699" available={false} />
      <SalesCard name="Tablet" price="$499" available={true} />
      <ShoppingList />
      <ClickExample />
      <MyButton message="Hello from React!" />;
    </>
  );
}

export default App;
