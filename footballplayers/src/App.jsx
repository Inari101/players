import Footer from "./components/Footer";
import Navigate from "./components/Navigate";
import Playercard from "./components/Playercard";
import players from "./data";

const App = () => {
  return (
    <div>
      <Navigate />
      <div className="container d-flex flex-wrap justify-content-center min-vh-100 gap-2 mt-2 shadow p-2">
       {players.map((player)=>(
        <Playercard key={player.id} player={player} />
       ))}
      </div>
      <Footer />
    </div>
  );
};

export default App;
