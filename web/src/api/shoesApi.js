import axios from "axios";

const BASE_URL = "http://192.168.2.11:3001/product";

class ShoesAPI {
  getAllShoes = async () => {
    return await axios.get(BASE_URL);
  };

  createShoe = async (data) => {
    return await axios.post(BASE_URL, data);
  };

  getShoeById = async (productId) => {
    return await axios.get(`${BASE_URL}/${productId}`);
  };

  updateShoe = async (productId, data) => {
    return await axios.put(`${BASE_URL}/${productId}`, data);
  };

  deleteShoe = async (productId) => {
    return await axios.delete(`${BASE_URL}/${productId}`);
  };
}

const shoesApi = new ShoesAPI();
export default shoesApi;
