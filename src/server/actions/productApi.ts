export const fetchProduct = async () => {
  try {
    const respone = await fetch(
      "https://apistore.cybersoft.edu.vn/api/Product"
    );
    const result = await respone.json();
    return result.content;
  } catch (error) {
    console.error("error fetch data", error);
  }
};

export const fetchProductById = async (id: number) => {
  try {
    const respone = await fetch(
      `https://apistore.cybersoft.edu.vn/api/Product/getid?id=${id}`
    );
    const result = await respone.json();
    return result.content;
  } catch (error) {
    console.error("error fetch data", error);
  }
};

export const fetchSearch = async (keyword: string) => {
  try {
    const respone = await fetch(
      `https://apistore.cybersoft.edu.vn/api/Product?keyword=${keyword}`
    );
    const result = await respone.json();
    return result.content;
  } catch (error) {
    console.error("error fetch data", error);
  }
};
