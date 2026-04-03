import './App.css';
import Tailwind from './tailwind';
import { Route, Routes } from 'react-router-dom';

function App() {
  return (
   <>
   <Routes>
   <Route path="/tailwind" element={<Tailwind />} />
   </Routes>
   </>
  );
}

export default App;
