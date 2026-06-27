export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="to-do">
        <h1 className="title text-2xl md:text-4xl">
          What are your tasks today?
        </h1>
        <form className="newtask"></form>
        <div className="tasks"></div>
      </main>
    </div>
  );
}
