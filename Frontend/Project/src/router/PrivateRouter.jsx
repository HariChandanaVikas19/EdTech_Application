import { Navigate } from 'react-router-dom';
import { useAuth } from '../components/Context/Contextapi';
const PrivateRouter = ({children}) => {
    let {token} = useAuth();
      if(!token){
        return <Navigate to="/login"/>
      }
      return children;
}

export default PrivateRouter