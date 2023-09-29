import {useNavigate} from "react-router-dom";
import {useEffect} from "react";
import {fetchToken} from "../api/api";

const NotFound: React.FC = () => {
    const navigate = useNavigate();
    const checkToken = async () => {
        const res = fetchToken();
        if (!await res){
            navigate('/login');
        }
    }
    useEffect(() => {
        checkToken();
    }, [])

    const handleNavigateHome = () => {
        navigate('/dashboard');
    };

    return (
        <div className='text-center'>
            <h2>Page not found</h2>
            <button onClick={handleNavigateHome}>Go to Dashboard</button>
        </div>
    );
};

export default NotFound;
