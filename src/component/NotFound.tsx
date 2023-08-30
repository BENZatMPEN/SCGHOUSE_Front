import {useNavigate} from "react-router-dom";
import {useEffect} from "react";
import axios from "axios";
import { fetchToken } from "../api/api";

const NotFound: React.FC = () => {
    const navigate = useNavigate();

    const handleNavigateHome = () => {
        navigate('/');
    };

    const checkToken = async () => {
        const res = fetchToken();
        if (await res === false){
            navigate('/login');
        }
    }
    useEffect(() => {
        checkToken();
    }, [])

    return (
        <div>
            <h2 className='text-center'>Page not found</h2>
            {/*<button onClick={handleNavigateHome}>Go to Home</button>*/}
        </div>
    );
};

export default NotFound;
