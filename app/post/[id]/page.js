import Link from 'next/link';

import Post from '../../componets/Post';

async function fetchData(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const result = await res.json();

  return result;
}

export default async function PagePost({ params: { id } }) {
  const post = await fetchData(id);

  return (
    <>
      <Link href="/">Home</Link>

      <div className="post">
        <Post post={post} />
      </div>
    </>
  );
}
