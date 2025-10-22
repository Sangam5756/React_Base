import AppRoutes from './routes/route'
import Navbar from './components/Navbar';
import { useInitializeUser } from "./hooks/useInitializeUser";

const App = () => {

  useInitializeUser();

  return (
    <div className='max-w-7xl'>
      <Navbar />
      <AppRoutes />
    </div>
  )
}


export default App;