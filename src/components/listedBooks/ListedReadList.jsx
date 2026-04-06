import React, { useContext, useEffect, useState } from "react";
import { BookContext } from "../../context/BookContext";
import ListedBookCard from "./ListedBookCard";

const ListedReadList = ({ sortingType }) => {
  const { readList } = useContext(BookContext);
  const [filteredReadList, setFilteredReadList] = useState(readList);

  useEffect(() => {
    let sortedBooks = [...readList];

    if (sortingType === "pages") {
      sortedBooks.sort((a, b) => b.totalPages - a.totalPages);
    } else if (sortingType === "rating") {
      sortedBooks.sort((a, b) => b.rating - a.rating);
    } else if (sortingType === "year") {
      sortedBooks.sort((a, b) => b.yearOfPublishing - a.yearOfPublishing);
    }

    setFilteredReadList(sortedBooks);
  }, [sortingType, readList]);

  if (filteredReadList.length === 0) {
    return (
      <div className="h-[40vh] flex items-center justify-center">
        <h2 className="font-bold text-3xl text-gray-500">No read list data found</h2>
      </div>
    );
  }

  return (
    <div className="space-y-6 mt-8">
      {filteredReadList.map((book) => (
        <ListedBookCard key={book.bookId} book={book} />
      ))}
    </div>
  );
};

export default ListedReadList;