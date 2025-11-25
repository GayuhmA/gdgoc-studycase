import axios from 'axios';

export const getBooks = async () => {
  try {
    const response = await axios.get("https://bukuacak-9bdcb4ef2605.herokuapp.com/api/v1/book");
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const getBooksByFilter = async (filters) => {
  try {
    const params = new URLSearchParams(filters).toString();
    const response = await axios.get(
      `https://bukuacak-9bdcb4ef2605.herokuapp.com/api/v1/book?${params}`
    );
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const getRandomBook = async () => {
  try {
    const response = await axios.get(
      "https://bukuacak-9bdcb4ef2605.herokuapp.com/api/v1/random_book"
    );

    return response.data;
  } catch (error) {
    console.error("Error fetching random book:", error);
    throw error;
  }
};