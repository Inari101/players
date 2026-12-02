import players from "../data";
import Playercard from "./Playercard";
const PlayerList = () => {
  return (
    <div>
      <div className="container d-flex flex-wrap justify-content-center min-vh-100 gap-2 mt-2 shadow p-2">
        {players.map((player) => (
          <Playercard key={player.id} player={player} />
        ))}
      </div>
    </div>
  );
}

export default PlayerList