import { useQuery } from "@tanstack/react-query";
import { getRandomJoke } from "./services/getRandomJoke";
import { Button } from "./components/ui/button";
import { FaArrowsRotate } from "react-icons/fa6";
import { Card, CardContent } from "./components/ui/card";
import { Spinner } from "./components/ui/spinner";
import ToggleTheme from "./components/ToggleTheme";

export default function App() {
  const currentDate = new Date();

  const { data, isPending, isError, refetch, isFetching } = useQuery({
    queryKey: ["joke"],
    queryFn: getRandomJoke,
    refetchOnWindowFocus: false,
  });

  function handleClick() {
    refetch();
  }

  return (
    <>
      <section className="flex h-screen flex-col justify-center text-center">
        <header className="md:mx-auto md:w-lg">
          <div className="flex mb-3 justify-end">
            <ToggleTheme />
          </div>
          <div className="m-auto mb-5 w-3xs">
            <img src="./img/chuck-norris.webp" alt="Chuck norris 8 bit photo" />
          </div>

          <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
            Chuck Norris Joke generator
          </h1>
          <h2 className="scroll-m-20 pb-2 text-xl font-semibold text-slate-500">
            Facts that will take your breath away
          </h2>
        </header>

        <main className="flex flex-col">
          <Card className="mx-8 my-6 self-center md:w-xl">
            <CardContent>
              {(isPending || isFetching) && "Loading..."}
              {isError && "Error to fetch data"}
              {!isFetching && data && data}
            </CardContent>
          </Card>
          <section className="flex justify-center">
            {isFetching ? (
              <Button disabled>
                <Spinner /> Loading...
              </Button>
            ) : (
              <Button onClick={handleClick}>
                <FaArrowsRotate />
                New Joke
              </Button>
            )}
          </section>
        </main>

        <footer className="fixed bottom-0 left-0 w-full bg-gray-800 p-4 text-white">
          <p className="text-center">
            {currentDate.getFullYear()}&copy; Randy Muñoz
          </p>
        </footer>
      </section>
    </>
  );
}
