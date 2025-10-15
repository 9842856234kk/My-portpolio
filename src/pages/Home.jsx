import kp from "/kp.jpg";
export default function Home() {
  return (
    <div className="flex justify-center w-full mx-60  h-full item center flex-col ">
      <img
        className="h-70 w-70 rounded-full justify-center ml-20 items-center flex-col"
        src={kp}
        alt=""
      />

      <h1 className="text-5xl text-shadow-black text-black italic underline underline-offset-2">
        Hellow! Its me krishna <br />
        prasad koirala known <br />
        as fullstack developer. <br />
      </h1>
    </div>
  );
}
