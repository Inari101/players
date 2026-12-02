import { Card } from "react-bootstrap";

const Playercard = ({ player }) => {
  return (
    <Card style={{ width: "18rem" }} className="shadow" >
      <Card.Img variant="top" src={player.image} style={{width:"270px", height:"350px", margin:"auto", objectFit:"cover"}} />
      <Card.Body>
        <Card.Title>{player.name}</Card.Title>
        <Card.Text>Team: {player.team}</Card.Text>
        <Card.Text>Nationality: {player.nationality}</Card.Text>
        <Card.Text>Number: {player.jerseyNumber}</Card.Text>
        <Card.Text>Age: {player.age}</Card.Text>
      </Card.Body>
    </Card>
  );
};

export default Playercard;
