import axios from 'axios';
const STAGING_API_URL = 'http://sspapi.rpcau.ac.in/api/';

// https://sspapi.rpcau.ac.in/api/PortalLogin/GetOrPostDataToStoredProcedure

export const API_URL = STAGING_API_URL;
let APIKit = axios.create({
  baseURL: STAGING_API_URL,
  timeout: 30000,
});

//!Axios Intercepture For Handle Missing Authentication
export const SetAPIResponseInterceptors = ({ On401Error = () => {} }) => {
  APIKit.interceptors.response.use(
    response => {
      //Handle Missing Authentication Error
      if (response.status === 401 && On401Error) {
        On401Error();
      }
      return response;
    },
    error => {
      return error;
    },
  );
};

export const UserService = {
  commonApiEndpoint: async (payload: any) => {
    const apiHeaders = {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    };
    return APIKit.post(
      'PortalLogin/GetOrPostDataToStoredProcedure',
      payload,
      apiHeaders,
    );
  },
};
