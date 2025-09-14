function Greeting({ name }) {
  return <h1>DUMBO, {name}</h1>;
}

export default function App() {
  return <Greeting name="world" />
}
