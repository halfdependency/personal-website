import Decoration from "@/components/decorations";

export default function Home() {
  return (
    <main className="page">

      <h1 className="title">
        aseem's website
      </h1>
      
      <nav>
        <a href="/">home</a>
        {" | "}
        <a href="/about">about</a>
        {" | "}
        <a href="/stuff">stuff</a>
      </nav>



      <p className="message">
        nothing interesting here yet
      </p>



      <img
        src="/gifs/scott-pilgrim.gif"
        alt="scott pilgrim"
      />

      <Decoration
        src="/gifs/spirit-pixel.gif"
        top={700}
        left="15%"
        width={120}
        rotate={-5}
      />

      <Decoration
        src="/gifs/mario-super-mario-bros-3.gif"
        top={250}
        left="50%"
        width={150}
      />

    </main>
  );
}