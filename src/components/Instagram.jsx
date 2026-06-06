import Post from './Post'

const Instagram = () => {
    const posts = [
        {
          id: 1,
          image: 
          'https://nk-online.uz/_next/image?url=https%3A%2F%2Fapi.nk-online.uz%2Fstorage%2Fphotos%2FKxQdTMWCQwPplA6J203CIR5599-100.webp&w=640&q=100',
          bgColor: 'bg-[#CBCBCB]',
          borderColor: 'border-[#727272]',
          price: '2 222 000 som',
          description:
            'Мужские кроссовки Nike Air force 1 . 07 tech ess',
        },
        {
          id: 2,
          image:
            'https://nk-online.uz/_next/image?url=https%3A%2F%2Fapi.nk-online.uz%2Fstorage%2Fphotos%2Fjaw1kpDLYgn0LuraenzxII7405-102.webp&w=640&q=100',
          bgColor: 'bg-[#5CA7FF]',
          borderColor: 'border-black',
          price: '2 636 000 som',
          description:
            'Мужские кроссовки Nike Nike free metcon 7',
        },
        {
          id: 3,
          image:
            'https://nk-online.uz/_next/image?url=https%3A%2F%2Fapi.nk-online.uz%2Fstorage%2Fphotos%2FgP1Sd7EmDgJlqx0AgXzWHQ2592-702.webp&w=640&q=100',
          bgColor: 'bg-[#D083FF]',
          borderColor: 'border-black',
          price: '4 092 000 som',
          description:
            'Мужские кроссовки Nike Nike pegasus premium',
        },
        {
          id: 4,
          image:
            'https://nk-online.uz/_next/image?url=https%3A%2F%2Fapi.nk-online.uz%2Fstorage%2Fphotos%2F78KQ6H1p1y79kmliNTYIHM6803-112.webp&w=640&q=100',
          bgColor: 'bg-[#FF99E2]',
          borderColor: 'border-black',
          price: '3 142 000 som',
          description:
            'Мужские кроссовки Nike Nike vomero 18',
        },
        {
            id: 5,
            image:
              'https://nk-online.uz/_next/image?url=https%3A%2F%2Fapi.nk-online.uz%2Fstorage%2Fphotos%2FhFI8Px3xaBfRydcVD2nUHJ0624-758.webp&w=640&q=100',
            bgColor: 'bg-[#C5C1C7]',
            borderColor: 'border-black',
            price: '2 912 000 som',
            description:
              'Мужские кроссовки Nike Nike air max 90',
          },
          {
            id: 6,
            image:
              'https://nk-online.uz/_next/image?url=https%3A%2F%2Fapi.nk-online.uz%2Fstorage%2Fphotos%2FUiQekRZlQmdWahiJHay5FQ1759-011.webp&w=640&q=100',
            bgColor: 'bg-[#5CFF62]',
            borderColor: 'border-black',
            price: '3 325 000 som',
            description:
              'Мужские кроссовки Nike Jordan spizike low',
          },
          {
            id: 7,
            image:
              'https://nk-online.uz/_next/image?url=https%3A%2F%2Fapi.nk-online.uz%2Fstorage%2Fphotos%2FKCYGORJBadZ41atq7raTFN8454-003.webp&w=640&q=100',
            bgColor: 'bg-[#CBCBCB]',
            borderColor: 'border-black',
            price: '3 371 000 som',
            description:
              'Мужские кроссовки Nike Zoom fly 6',
          },
          {
            id: 8,
            image:
              'https://nk-online.uz/_next/image?url=https%3A%2F%2Fapi.nk-online.uz%2Fstorage%2Fphotos%2F27sQkY9MfvHDIhNCDv78553558-046.webp&w=640&q=100',
            bgColor: 'bg-[#5CA7FF]',
            borderColor: 'border-black',
            price: '2 605 000 som',
            description:
              'Мужские кроссовки Nike Air jordan 1 low',
          },
          {
            id: 9,
            image:
              'https://nk-online.uz/_next/image?url=https%3A%2F%2Fapi.nk-online.uz%2Fstorage%2Fphotos%2F4nLKu7zNT8dpOHvX5v8QIU2363-100.webp&w=640&q=100',
            bgColor: 'bg-[#D083FF]',
            borderColor: 'border-black',
            price: '2 406 000 som',
            description:
              'Мужские кроссовки Nike Air force 1 .07 lv8',
          },
          {
            id: 10,
            image:
              'https://nk-online.uz/_next/image?url=https%3A%2F%2Fapi.nk-online.uz%2Fstorage%2Fphotos%2F45smYg7UeIVv8lUVnshiIO9279-008.webp&w=640&q=100',
            bgColor: 'bg-[#FF99E2]',
            borderColor: 'border-black',
            price: '2 605 000 som',
            description:
              'Мужские кроссовки Nike Nike air max moto 2k',
          },
      ];
      
      posts.map((element)=>{
        console.log(element);
      });
  return (
    <div 
      className="p-[47px] flex flex-col gap-[47px] min-h-screen bg-[linear-gradient(154.48deg,#2A5AF7_4.61%,#AB229B_78.86%)] ;">
      <h1 className="text-3xl font-bold text-white">
        Products
      </h1>
      <div className="grid grid-cols-5 gap-[47px] justify-items-center">
        {posts.map((element) =>(
            <Post img={element.image} info={element.description} bgColor={element.bgColor} borderColor={element.borderColor} price={element.price} key={element.id}/>
        ))}
      </div>
    </div>
  )
}

export default Instagram
