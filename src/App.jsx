import { useEffect, useState } from 'react';
import { FaRandom } from 'react-icons/fa';
import { BsChatRightQuoteFill } from 'react-icons/bs';

export const RandomQuotesGenerator = () => {
  const [quote, setQuote] = useState(null);

  const getRandom = () => {
    const id = Math.floor(Math.random() * 100) + 1;
    fetch(`https://b13o.github.io/tech-quotes-api/api/quotes/${id}`)
      .then((res) => res.json())
      .then(setQuote);
  };

  // 最初に1回だけ実行
  useEffect(() => {
    getRandom();
  }, []);

  return (
    <>
      <h1 className="text-4xl text-center font-bold mb-3">
        Random Quotes Generator
      </h1>
      <p className="text-center my-6">
        有名なプログラマの格言が、ランダムに表示されます。
        <br />
        先人の知恵に触れて、モチベーションを高めましょう！
      </p>
      <div className="flex justify-center my-6">
        <button className="btn flex items-center gap-2 " onClick={getRandom}>
          <FaRandom />
          <div>Generate</div>
        </button>
      </div>
      <div className="bg-neutral p-6 rounded-lg">
        <div className="mb-3 bg-base-100 pt-1 text-3xl h-16 w-16 rounded-full flex justify-center items-center">
          <BsChatRightQuoteFill />
        </div>
        {quote && (
          <>
            <p className="text-xl my-5">"{quote.quote}"</p>
            <p className="text-right">- {quote.author}</p>
          </>
        )}
      </div>
    </>
  );
};
