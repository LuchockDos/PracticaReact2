import { Contador2 } from "./Components/Contador2";
import { Counter } from "./Components/Counter";
import { Footer } from "./Components/Footer";
import { Header } from "./Components/Header";
import { Saludo } from "./Components/Saludo";
import { ToDoList } from "./Components/ToDoList";


function App() {

  return (
    <>
    <Header></Header>
      <section>
        <h2>Contadores independientes</h2>
        <Counter initialValue={10}/>
        <Contador2 initialValue={100}/>
      </section>
      <section>
        <p>Usa los contadores para practicar tus clicks y lógica de React.</p>
      </section>
      <section>
        <Saludo></Saludo>
      </section>
      <section>
        <ToDoList></ToDoList>
      </section>
      <Footer></Footer>
    </>
  );
}
export default App;