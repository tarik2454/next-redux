'use client';

import { API } from '../../config/globalConfig';
import {
  Container,
  PageTitle,
  PageWrapper,
  Section,
} from '../../shared/components';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

interface PostProps {
  id: number;
  title: string;
}

//! Использование async/await с fetch для получения данных
// interface PostProps {
//   id: number;
//   title: string;
// }

// const BASE_URL = 'https://jsonplaceholder.typicode.com/';

// async function fetchData(endPoint?: string): Promise<Posts[]> {
//   const res = await fetch(`${BASE_URL}/${endPoint}`);

//   const data = await res.json();
//   return data;
// }
//! ========================================

//! Использование then/catch с fetch для получения данных
// interface PostProps {
//   id: number;
//   title: string;
// }

// const BASE_URL = 'https://jsonplaceholder.typicode.com/';

// function fetchData(endPoint?: string): Promise<PostProps[]> {
//   return fetch(`${BASE_URL}/${endPoint}`)
//     .then(response => {
//       return response.json();
//     })
//     .then(data => {
//       return data;
//     });
// }
//! ========================================

export default function TestPost({
  params,
  searchParams,
}: {
  params: any;
  searchParams: any;
}) {
  //* params: это объект, который содержит параметры маршрута. В Next.js, когда вы используете динамические маршруты (например, [postId].js), параметры из URL доступны через объект params. Например, если у вас есть маршрут /posts/[postId], и URL выглядит как /posts/123, то params будет содержать объект { postId: '123' }.
  // console.log(params);
  //* searchParams: это объект, который содержит параметры запроса URL. Параметры запроса - это часть URL после знака вопроса ?. Например, если у вас есть URL /search?q=nextjs, то searchParams будет содержать объект { q: 'nextjs' }
  // console.log(searchParams);

  // Маршрут к страницам
  const router = useRouter();
  // Название страницы в url
  const pathname = usePathname();

  //* useRouter - это хук, предоставляемый библиотекой React Router или Next.js для получения доступа к объекту маршрутизации. Этот объект предоставляет информацию о текущем URL и методы для навигации, такие как push, replace и т. д. useRouter обычно используется в функциональных компонентах для получения доступа к маршрутам и их параметрам.
  // console.log(router);
  //* usePathname — это перехватчик клиентского компонента, который позволяет вам прочитать путь текущего URL- адреса
  // console.log(pathname);

  //! Использование async/await с fetch для получения данных
  // const [data, setData] = useState<PostProps[]>([]);

  // useEffect(() => {
  //   const fetchDataAsync = async () => {
  //     try {
  //       const fetchedData = await fetchData('posts');
  //       setData(fetchedData);
  //     } catch (error) {
  //       console.warn(error);
  //     }
  //   };

  //   fetchDataAsync();
  // }, []);
  //! ========================================

  //! Использование then/catch с fetch для получения данных
  // const [data, setData] = useState<PostProps[]>([]);

  // useEffect(() => {
  //   fetchData('posts')
  //     .then(fetchedData => {
  //       setData(fetchedData);
  //     })
  //     .catch(error => {
  //       console.warn(error);
  //     });
  // }, []);
  //! ========================================

  const [data, setData] = useState<PostProps[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await API.get('posts');
        setData(response.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <PageWrapper>
      <Section>
        <Container>
          <>
            <PageTitle name="Posts Axios" />
            <ul>
              {data.map(post => (
                <li key={post.id}>
                  <Link href={`/posts/${post.id}`}>
                    <h3 className="text-[18px]">
                      {post.title.charAt(0).toUpperCase() + post.title.slice(1)}
                    </h3>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        </Container>
      </Section>
    </PageWrapper>
  );
}
