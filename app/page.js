import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <h1>
        <Link href="/">Home</Link>
      </h1>
      <Link href="/client">Client</Link>
      <br />
      <Link href="/client/12345">Client/Id</Link>
      <br />
      <Link href="/client/show">Client/Show</Link>
    </div>
  );
}
