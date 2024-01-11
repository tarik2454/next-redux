import Link from 'next/link';

export default function ClientId({ params }) {
  return (
    <div>
      <Link href="/">Home</Link>
      <h1>ClientId страница</h1>
      <p>{params.clientid}</p>
    </div>
  );
}
