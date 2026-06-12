export default async function Home() {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  const data = await response.json();

  return (
    <div>
      <h1>{data.title}</h1>
      <p>{data.completed ? "True" : "False"}</p>
    </div>
  );
}
