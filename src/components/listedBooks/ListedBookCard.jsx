import React from "react";
import { Link } from "react-router";
import { CiLocationOn } from "react-icons/ci";
import { HiOutlineUsers } from "react-icons/hi2";
import { IoDocumentTextOutline } from "react-icons/io5";

const ListedBookCard = ({ book }) => {
  const {
    bookId,
    bookName,
    author,
    image,
    tags,
    yearOfPublishing,
    publisher,
    totalPages,
    category,
    rating,
  } = book;

  return (
    <div className="border border-gray-200 rounded-2xl p-6 grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6">
      <div className="bg-[#F3F3F3] rounded-2xl flex items-center justify-center p-6">
        <img src={image} alt={bookName} className="h-[170px] object-contain" />
      </div>

      <div className="space-y-4">
        <h2 className="text-3xl font-bold">{bookName}</h2>
        <p className="font-semibold text-gray-600">By : {author}</p>

        <div className="flex flex-wrap items-center gap-3">
          <span className="font-bold">Tag</span>
          {tags.map((tag, ind) => (
            <span
              key={ind}
              className="px-4 py-2 rounded-full bg-green-50 text-green-500 font-semibold"
            >
              #{tag}
            </span>
          ))}
          <span className="flex items-center gap-1 text-gray-600">
            <CiLocationOn size={20} />
            Year of Publishing: {yearOfPublishing}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-gray-600">
          <span className="flex items-center gap-2">
            <HiOutlineUsers size={20} />
            Publisher: {publisher}
          </span>
          <span className="flex items-center gap-2">
            <IoDocumentTextOutline size={20} />
            Page {totalPages}
          </span>
        </div>

        <div className="border-t pt-4 flex flex-wrap items-center gap-4">
          <span className="px-4 py-2 rounded-full bg-blue-50 text-blue-500 font-semibold">
            Category: {category}
          </span>
          <span className="px-4 py-2 rounded-full bg-amber-50 text-amber-500 font-semibold">
            Rating: {rating}
          </span>

          <Link
            to={`/bookDetails/${bookId}`}
            className="btn bg-[#23BE0A] text-white border-none hover:bg-[#1fa709] rounded-full px-6"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ListedBookCard;