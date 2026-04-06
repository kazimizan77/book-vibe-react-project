import React, { useContext, useEffect, useState } from "react";
import { BookContext } from "../../context/BookContext";
import ListedBookCard from "./ListedBookCard";

const ListedWishList = ({ sortingType }) => {
  const { wishList } = useContext(BookContext);
  const [filteredWishList, setFilteredWishList] = useState(wishList);

  useEffect(() => {
    let sortedBooks = [...wishList];

    if (sortingType === "pages") {
      sortedBooks.sort((a, b) => b.totalPages - a.totalPages);
    } else if (sortingType === "rating") {
      sortedBooks.sort((a, b) => b.rating - a.rating);
    } else if (sortingType === "year") {
      sortedBooks.sort((a, b) => b.yearOfPublishing - a.yearOfPublishing);
    }

    setFilteredWishList(sortedBooks);
  }, [sortingType, wishList]);

  if (filteredWishList.length === 0) {
    return (
      <div className="h-[40vh] flex items-center justify-center">
        <h2 className="font-bold text-3xl text-gray-500">No wish list data found</h2>
      </div>
    );
  }

  return (
    <div className="space-y-6 mt-8">
      {filteredWishList.map((book) => (
        <ListedBookCard key={book.bookId} book={book} />
      ))}
    </div>
  );
};

export default ListedWishList;