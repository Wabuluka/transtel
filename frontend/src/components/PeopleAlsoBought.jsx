import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import axios from "../lib/axios";
import LoadingSpinner from "./LoadingSpinner";
import ProductCard from "./ProductCard";
import { useProductStore } from "../stores/useProductStore";

function PeopleAlsoBought() {
  // const { fetchRecommendations, loading, recommendations } = useProductStore();

  const [recommendations, setRecommendations] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const fetchRecommendations = async () => {
    try {
      const res = await axios.get("/products/recommendations");
      setRecommendations(res.data);
    } catch (error) {
      toast.error(
        error.response.data.message ||
          "An error occurred while fetching recommendations"
      );
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchRecommendations();
  }, []);

  if (isLoading) return <LoadingSpinner />;

  return (
    <div className="mt-8">
      <h3 className="text-2xl font-semibold text-emerald-400">
        People also bought
      </h3>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg: grid-col-4">
        {recommendations.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default PeopleAlsoBought;
