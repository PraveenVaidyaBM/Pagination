import { useEffect, useState } from "react";
import "./App.css";
import ProductsCard from "./ProductsCard";
import { PAGE_SIZE } from "./constant";
import Pagination from "./Pagination";

function App() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);

  const fetchData = async () => {
    const response = await fetch("https://dummyjson.com/products?limit=500");
    const data = await response.json();
    setProducts(data.products);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const totalPages = Math.ceil(products.length / PAGE_SIZE);
  const startIndex = currentPage * PAGE_SIZE;
  const endIndex = startIndex + PAGE_SIZE;

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handlePrevPage = () => {
    setCurrentPage((prevPage) => prevPage - 1);
  };

  const handleNextPage = () => {
    setCurrentPage((prevPage) => prevPage + 1);
  };

  return (
    <>
      <div className="App">
        <h1>Pagination Example</h1>
        {products?.length > 0 ? (
          <div className="products-container">
            {products.slice(startIndex, endIndex).map((product) => {
              return (
                <ProductsCard
                  key={product?.id}
                  image={product?.thumbnail}
                  title={product?.title}
                />
              );
            })}
          </div>
        ) : (
          <p>No products found</p>
        )}
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          handlePageChange={handlePageChange}
          handlePrevPage={handlePrevPage}
          handleNextPage={handleNextPage}
        />
      </div>
    </>
  );
}

export default App;
