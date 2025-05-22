import axios from 'axios';
import { appConfig } from '../config/appConfig';
import { ConfigHeader, ReqSkipZone } from './api.type';

const token = localStorage.getItem('access_token');
const config: ConfigHeader = {
  headers: {
    Authorization: `Bearer ${token}`,
  },
};

export const getZone = async (zone:string) => {
  try {
    const call = await axios.get(`${appConfig.apiEndpoint}/api/report/part-zone/${zone}`, config);
    return call;
  } catch (error) {
    console.error('error APIs get part zone :', error);
  }
};
