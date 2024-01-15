import Link from 'next/link';

export default function ClientId({ params }) {
  return (
    <>
      <h1>ClientId страница</h1>
      <p>{params.clientid}</p>
      <Link href="/">Home</Link>
    </>
  );
}
