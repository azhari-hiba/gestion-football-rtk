import './App.css';
import TicketList from './components/TicketList';
import {BrowserRouter,Routes,Route,Link} from'react-router-dom';
import AddTicketForm from './components/AddTicketForm';
import TicketDetails from './components/TicketDetails';
function App() {
  
  return (
    <div>
      <BrowserRouter>
     <menu>
      <Link to={'/'} style={{backgroundColor:"purple",margin:'5px',color:'white',padding:'5px'}}>Tickets</Link>
      <Link to={'/add'} style={{backgroundColor:"purple",margin:'5px',color:'white',padding:'5px'}}>Ajouter</Link>
     </menu>
      <Routes>
        <Route path='/' element={<TicketList ></TicketList>}></Route>
        <Route path='/add' element={<AddTicketForm ></AddTicketForm>}></Route>
        <Route path='/ticket/:id' element={<TicketDetails ></TicketDetails>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
