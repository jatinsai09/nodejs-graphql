const products = require("../data/products");

const resolvers = {
  Query: {
    products: () => products,
    product: (_, { id }) => products.find((product) => product.id === id),
  },

  Mutation: {
    createProduct: (_, { title, category, price, inStock }) => {
      const newlyCreatedProduct = {
        id: String(products.length + 1),
        title,
        category,
        price,
        inStock,
      };
      products.push(newlyCreatedProduct);
      return newlyCreatedProduct;
    },

    deleteProduct: (_, { id }) => {
      const productIndex = products.findIndex((product) => product.id === id);

      if (productIndex === -1) {
        return false;
      }
      products.splice(productIndex, 1);

      return true;
    },

    updateProduct: (_, { id, ...updates }) => {
      const productIndex = products.findIndex((product) => product.id === id);

      if (productIndex === -1) {
        return null;
      }

      const updatedProduct = { ...products[productIndex], ...updates };
      products[productIndex] = updatedProduct;

      return updatedProduct;
    },
  },
};

module.exports = resolvers;
