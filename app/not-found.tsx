const NotFound = () => {
  return (
    <div className="flex flex-col flex-1 items-center w-full h-full justify-center p-6 bg-zinc-50 font-sans dark:bg-black">
      {/* Added GIF here */}
      <img
        src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExY3d0NnF0MnpjanZ3Z2dzM2lkNjAzazdzcXN2bGY2cm9rbjQwY3oydSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Q3J5xe18ZEOVZqWA8x/giphy.gif"
        alt="Confused Travolta GIF"
        className="w-full max-w-sm rounded-lg  mb-8 pointer-events-none"
      />

      <h1 className="text-4xl font-bold text-gray-900 dark:text-white text-center">
        404 - ページが見つかりません
      </h1>
      <p className="mt-4 text-lg text-gray-700 dark:text-gray-300 text-center">
        お探しのページは存在しません。
      </p>

      <a
        href="/"
        className="mt-8 px-6 py-3 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors dark:bg-blue-500 dark:hover:bg-blue-600"
      >
        ホームに戻る
      </a>
    </div>
  );
};

export default NotFound;