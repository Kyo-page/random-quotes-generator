import { useEffect, useState } from 'react';
import { FaRandom } from 'react-icons/fa';
import { BsChatRightQuoteFill } from 'react-icons/bs';

const BASE_URL = "https://b13o.github.io/tech-quotes-api";

async function getRandom() {
  // Math.random() を使って1から100までの数字をランダムに作ります。
  const id = Math.floor(Math.random() * 100) + 1;
  // fetch を使って、その数字（ID）に対応する名言を取得します。
  // await は「データのダウンロードが終わるまで待つ」という命令です。
  const response = await fetch(`${BASE_URL}/api/quotes/${id}`);
  return response.json();
}

export const RandomQuotesGenerator = () => {
  // quote: 現在表示されている名言データが入る変数です。最初は何も入っていないので null です。
  // setQuote: quote の中身を新しい名言に書き換えるための専用の関数です。
  const [quote, setQuote] = useState(null);

  // ローディング中/エラー発生の状態管理を追加
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);


  // useEffect は、「画面が表示された（または更新された）タイミングで実行したい処理」を記述する場所です。
  useEffect(() => {
    // この active 変数は、「通信が終わった時、まだこの画面は存在しているか？」を
    // 確認するための旗（フラグ）です。
    // 実行開始: active = true にして、データの取得を開始します。
    let active = true;
    getRandom()
      // データの取得に成功したときに実行されます。
      .then((quote) => {
        // 安全確認: 通信には時間がかかります。もし通信が終わる前にユーザーが別のページに移動してしまった場合、
        // active は false になっています。そのため、if (active) のチェックで 
        // setQuote（画面更新）をスキップし、消えた画面に対してデータを送ろうとするエラーを防いでいます。
        if (active) {
          setQuote(quote);
        }
      })
      // 通信エラー（オフライン、サーバーダウンなど）が起きたときに実行されます。
      .catch((error) => {
        // setError(error) を実行し、「何が原因で失敗したか」を保存します。
        // これにより、画面にエラーメッセージを表示する準備が整います。
        setError(error);
      })
      // 成功しても失敗しても、最後に必ず実行されます。
      .finally(() => {
        // 「読み込み中」の状態を終わらせます。
        setIsLoading(false);
      });

    // クリーンアップ
    return () => {
      active = false;
    };
    // 末尾にある [] は依存配列と呼ばれます。ここを空にすることで、
    // 「このコンポーネントが最初に画面に現れた時（マウント時）に1回だけ実行する」という指示になります。 
    // これがないと、画面が更新されるたびに何度もAPIを叩きに行ってしまい、無限ループになる危険があります。
  }, []); // ← この空のカッコが重要！

  const handleClick = () => {
    setIsLoading(true);
    setError(null);
    getRandom()
      .then((quote) => {
        setQuote(quote);
      })
      .catch((error) => {
        setError(error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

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
        <button className="btn flex items-center gap-2 " onClick={handleClick}>
          <FaRandom />
          <div>Generate</div>
        </button>
      </div>
      <div className="bg-neutral p-6 rounded-lg">
        <div className="mb-3 bg-base-100 pt-1 text-3xl h-16 w-16 rounded-full flex justify-center items-center">
          <BsChatRightQuoteFill />
        </div>

        {
          // 「今、読み込み中？」→ はい（true）なら、ぐるぐる回るアニメーション（スピナー）を表示。
          isLoading ? (
            <div className="flex justify-center items-center h-32">
              <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500" />
            </div>

            // 「読み込み中じゃないけど、エラーが起きた？」→ はい（true）なら、赤い文字でエラーメッセージと「再試行」ボタンを表示。
          ) : error ? (
            <div className="flex justify-center items-center h-36">
              <div className="text-red-500 text-center">
                <p>エラーが発生しました。</p>
                <p>{error.message}</p>
                <button className="btn flex items-center gap-2 " onClick={handleClick}>
                  <FaRandom />
                  <div>再試行</div>
                </button>
              </div>
            </div>

            // 「読み込み中でもエラーでもない」→ つまり、無事にデータが届いた！ので、名言の中身を表示。
          ) : (
            <>
              <p className="text-xl my-5">"{quote?.quote}"</p>
              <p className="text-right">- {quote?.author}</p>
            </>
          )}
      </div>
    </>
  );
};
