import { getApiContext } from '../utils/apiClient';

export async function getUsers() {

  const api = await getApiContext();

  try {

    const response = await api.get('https://httpbin.org/get');

    return response;

  } catch (error) {

    console.log("API connection failed:", error);

    throw error;

  }

}