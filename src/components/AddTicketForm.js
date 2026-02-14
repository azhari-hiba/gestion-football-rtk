import { useState } from "react";
import { useDispatch,useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ADD_TICKET } from "../ticketsSlice";

export default function AddTicketForm() {
  const [titre, setTitre] = useState("");
  const [ticketDay, setTicketDay] = useState("");
  const [price, setPrice] = useState("");
  const navigate=useNavigate();
  const dispatch=useDispatch();
  const tickets=useSelector((state)=>state.tickets);
  const Ajouter = (e) => {
    e.preventDefault();
    dispatch(ADD_TICKET({id:tickets.length+1,titre,ticketDay,price}))
    setTitre("");
    setTicketDay("");
    setPrice("");
    navigate('/')
  };

  return (
    <div>
      <form onSubmit={Ajouter}>
        <label>Titre:</label>
        <input
          type="text"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
        />
        <br></br>
        <label>Jour:</label>
        <input
          type="text"
          value={ticketDay}
          onChange={(e) => setTicketDay(e.target.value)}
        />
        <br></br>
        <label>Price:</label>
        <input
          type="text"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <br></br>
        <button>Ajouter</button>
      </form>
    </div>
  );
}
