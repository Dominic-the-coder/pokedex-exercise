import axios from "axios";

const API_URL = "http://localhost:3000";

/* 
    INSTRUCTION: 
    - Create a function to fetch pokemons from the API. 
    - API call may include query parameters for search and type.
*/

export const getPokemons = async (search = "", type = "") => {
  try {
    const response = await axios.get(
      API_URL + "/pokemons?search=" + search + "&type=" + type
    );
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

/* INSTRUCTION: Create a function to fetch types from the API. */

export const getTypes = async () => {
  try {
    const response = await axios.get(API_URL + "/types");
    console.log(response);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};