"use client";

type Shoes = {
  id: number;
  name: string;
  sizes: number[];
  alias: string;
  price: number;
  description: string;
  size: string;
  shortDescription: string;
  quantity: number;
  deleted: boolean;
  categories: string;
  relatedProducts: string;
  feature: boolean;
  image: string;
  imgLink: string;
};

type Props = {
  shoes: Shoes;
};

const ShoesComponent = ({ shoes }: Props) => {
  return (
    <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
      <a href="#">
        <Image
          className="rounded-t-lg"
          src={shoes.image}
          alt={shoes.name}
          width={400}
          height={1000}
        />
      </a>
      <div className="p-5">
        <a href="#">
          <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            {shoes.name}
          </h5>
        </a>
      </div>
    </div>
  );
};

import Image from "next/image";
// import Image from "next/image";
import { useState, useEffect } from "react";

export default function Home() {
  // const [count, setCount] = useState(0);
  const [data, setData] = useState<Shoes[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const respone = await fetch(
          "https://apistore.cybersoft.edu.vn/api/Product"
        );
        const result = await respone.json();
        setData(result.content);
      } catch (error) {
        console.error("error fetch data", error);
      }
    };
    fetchData();
  }, []);

  const renderShoes = () => {
    return data.map((shoe) => <ShoesComponent key={shoe.id} shoes={shoe} />);
  };

  return (
    <div className="container mx-auto grid grid-cols-4 gap-5">
      {renderShoes()}
    </div>
  );
}
