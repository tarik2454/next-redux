import Link from 'next/link';

async function fetchData() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  const result = await res.json();

  return result;
}

export default async function Home() {
  const posts = await fetchData();

  return (
    <>
      <h1>Главная страница </h1>
      {posts.map(item => (
        <div key={item.id} className="post">
          <h2>{item.title}</h2>
          <p>{item.body}</p>
          <Link href={`/post/` + item.id}>Детальнее</Link>
        </div>
      ))}
      <div>
        <Link href="/client">Client</Link>
        <br />
        <Link href="/client/12345">Client/Id</Link>
        <br />
        <Link href="/client/show">Client/Show</Link>
      </div>
    </>
  );
}
