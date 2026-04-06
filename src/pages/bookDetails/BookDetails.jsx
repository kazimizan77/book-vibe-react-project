import React, { useContext } from "react";
import { useLoaderData, useParams } from "react-router";
import { BookContext } from "../../context/BookContext";

const BookDetails = () => {
  const { bookId: bookParamsId } = useParams();
  const books = useLoaderData();

  const expectedBook = books.find(
    (book) => book.bookId === Number(bookParamsId),
  );

  const {
    bookName,
    author,
    image,
    review,
    totalPages,
    rating,
    category,
    tags,
    publisher,
    yearOfPublishing,
  } = expectedBook;

  const { handleMarkAsRead, handleWishList } = useContext(BookContext);

  return (
    <div className="container mx-auto px-4 my-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <figure className="w-full flex items-center justify-center bg-[#F3F3F3] rounded-3xl p-10 min-h-[650px]">
          <img
            src={image}
            alt={bookName}
            className="max-h-[500px] object-contain"
          />
        </figure>

        <div className="space-y-5">
          <h2 className="text-4xl md:text-5xl font-bold">{bookName}</h2>
          <p className="text-2xl font-semibold text-gray-600">By : {author}</p>

          <p className="py-4 border-y text-xl text-gray-700">{category}</p>

          <p className="text-lg leading-9 text-gray-600">
            <span className="font-bold text-black">Review :</span> {review}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <span className="font-bold text-lg">Tag</span>
            {tags.map((tag, ind) => (
              <span
                key={ind}
                className="px-4 py-2 rounded-full bg-green-50 text-green-500 font-semibold"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="border-t pt-6 space-y-4 text-lg">
            <div className="grid grid-cols-2 gap-2">
              <span className="text-gray-600">Number of Pages:</span>
              <span className="font-bold">{totalPages}</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <span className="text-gray-600">Publisher:</span>
              <span className="font-bold">{publisher}</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <span className="text-gray-600">Year of Publishing:</span>
              <span className="font-bold">{yearOfPublishing}</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <span className="text-gray-600">Rating:</span>
              <span className="font-bold">{rating}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4">
            <button
              className="btn bg-white text-black border border-gray-400 hover:bg-gray-100 px-8"
              onClick={() => handleMarkAsRead(expectedBook)}
            >
              Read
            </button>
            <button
              className="btn bg-[#59C6D2] text-white border-none hover:bg-[#4ab3bf] px-8"
              onClick={() => handleWishList(expectedBook)}
            >
              Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
