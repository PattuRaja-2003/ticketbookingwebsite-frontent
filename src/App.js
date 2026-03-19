import './App.css';
import Routing from './Components/Routing/Routing';
import NavBar from './Components/Navbar/NavBar';
import { SelectedMovieContext, SelectedMovieContextProvider } from './Context/SelectMovies';
import { useContext } from 'react';


function App() {
  return (
    <SelectedMovieContextProvider>
    <div className="App">
      <NavBar/>
      <Routing/> 
    </div>
    </SelectedMovieContextProvider>
  );
}

export default App;
