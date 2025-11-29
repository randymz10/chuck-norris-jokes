interface Data {
  icon_url: string;
  id: string;
  url: string;
  value: string;
}

export const getRandomJoke = async () => {
  try {
    const response: Response = await fetch(
      "https://api.chucknorris.io/jokes/random",
    );
    const data: Data = await response.json();
    return data.value;
  } catch (error) {
    console.log(error);
  }
};
