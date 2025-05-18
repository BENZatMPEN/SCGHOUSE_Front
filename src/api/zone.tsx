import axios from 'axios';
import { appConfig } from '../config/appConfig';
import { ConfigHeader, ReqSkipZone } from './api.type';

const token = localStorage.getItem('access_token');
const config: ConfigHeader = {
  headers: {
    Authorization: `Bearer ${token}`,
  },
};

export const getZone = async () => {
  try {
    const call = await axios.get(`${appConfig.apiEndpoint}/api/report/part-zone/5`, config);
    return call;
  } catch (error) {
    console.error('error APIs get part zone :', error);
  }
};
