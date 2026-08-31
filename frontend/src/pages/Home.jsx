import ProductCard from "../components/ProductCard";
import api from "../api"
import { useEffect, useState } from "react";

function Home() {
  const [container, setContainer] = useState([]); 
  const [loading, setLoading] = useState(true);  

  useEffect(() => {
    async function getItems() {
      try {
        const data = await api.get("/api/product/");
        setContainer(data.data); 
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false); 
      }
    }

    getItems();
  }, []); 

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      {/* <TopBanner /> */}
      <div className="card-holder">
        {container.map((item, index) => (
          <ProductCard key={index} product = {item.product} price = {item.price} description={item.description} image={item.image}/>
        ))}
      </div>
    </div>
  );
}

export default Home;
