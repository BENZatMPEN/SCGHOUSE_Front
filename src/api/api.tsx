import axios from "axios";

export const fetchToken = async (): Promise<boolean> => {
    try {
        const accessToken = localStorage.getItem('access_token');
        const refreshToken = localStorage.getItem('refresh_token');

        const response = await axios.post(`${process.env.REACT_APP_BACKEND_API_ENDPOINT}/api/auth`, {}, {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
            data: {
                refresh_token: refreshToken,
            },
        });

        // console.log(response)
        return true;
    } catch (error) {
        console.error('Error:', error);
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        return false;
    }
}
