import { useEffect, useState } from "react";
import api from "./api";

function App() {

  const [products, setProducts] = useState([]);

  useEffect(() => {

    api.get("/categories/Laptop/products")
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));

  }, []);

  return (

    <div>

      <h2>Products</h2>

      {products.map((p, i) => (

        <div key={i}>
          {p.productName}
        </div>

      ))}

    </div>

  );

}

export default App;