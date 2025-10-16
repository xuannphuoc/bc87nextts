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

import { fetchSearch } from "@/server/actions/productApi";
import Image from "next/image";
import Link from "next/link";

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
        <Link
          className="text-blue-500 hover:underline border"
          href={`/detail/${shoes.id}`}
        >
          Detail
        </Link>
      </div>
    </div>
  );
};

export default async function Search({ searchParams }: any) {
  const { keyword } = searchParams;
  const data = await fetchSearch(keyword);
  console.log(data);

  const renderShoes = () => {
    return data?.map((shoe: Shoes) => (
      <ShoesComponent key={shoe.id} shoes={shoe} />
    ));
  };

  return <div>{renderShoes()}</div>;
}
