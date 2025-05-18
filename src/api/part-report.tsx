import axios from "axios"
import { appConfig } from "../config/appConfig"
import { ConfigHeader, ReqSkipZone } from "./api.type"


const token = localStorage.getItem('access_token');
const config: ConfigHeader = {
  headers: {
    Authorization: `Bearer ${token}`,
  },
};

export const updateSkipUit = async (id:string, req:ReqSkipZone) => {
  try {
    const call = await axios.put(`${appConfig.apiEndpoint}/api/skip-zone/${id}`, req, config)
    return call
  } catch (error) {
    console.error('error APIs update skip unit :',error)
  }
}