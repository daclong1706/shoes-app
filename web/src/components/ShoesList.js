import React, { useEffect, useState } from "react";
import shoesApi from "../api/shoesApi";

const ShoeList = () => {
  const [shoes, setShoes] = useState([]);

  useEffect(() => {
    const fetchShoes = async () => {
      try {
        const response = await shoesApi.getAllShoes();
        setShoes(response.data);
      } catch (error) {
        console.error("Failed to fetch shoes", error);
      }
    };

    fetchShoes();
  }, []);

  return (
    <div>
      <h2>List of Shoes</h2>
      {shoes.length > 0 ? (
        <ul>
          {shoes.map((shoe) => (
            <li key={shoe.productId}>
              {shoe.name} - {shoe.brand} - {shoe.price} VND
            </li>
          ))}
        </ul>
      ) : (
        <p>No shoes available.</p>
      )}
    </div>
  );
};

export default ShoeList;
