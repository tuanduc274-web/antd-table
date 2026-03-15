import { Table } from "antd";
import { useEffect, useState } from "react";
import axios from "axios";

const ProductsTable = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then(res => {
        const products = res.data.map(item => ({
          key: item.id,
          id: item.id,
          title: item.title,
          price: item.price,
          category: item.category
        }));

        setData(products);
      });
  }, []);

  const columns = [
    { title: "ID", dataIndex: "id" },
    { title: "Title", dataIndex: "title" },
    { title: "Price", dataIndex: "price" },
    { title: "Category", dataIndex: "category" }
  ];

  return (
    <Table
      columns={columns}
      dataSource={data}
      pagination={{ pageSize: 10 }}
    />
  );
};

export default ProductsTable;