import React, { useState } from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import ListedReadList from "../../components/listedBooks/ListedReadList";
import ListedWishList from "../../components/listedBooks/ListedWishList";

const Books = () => {
  const [sortingType, setSortingType] = useState("");

  return (
    <div className="container mx-auto px-4 my-8">
      <div className="bg-[#F3F3F3] rounded-2xl py-8 mb-8">
        <h2 className="text-4xl font-bold text-center">Books</h2>
      </div>

      <div className="flex justify-center mb-10">
        <div className="dropdown dropdown-bottom">
          <div
            tabIndex={0}
            role="button"
            className="btn bg-[#23BE0A] text-white border-none hover:bg-[#1fa709] px-8"
          >
            Sort By ⌄
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content menu bg-base-100 rounded-box z-[1] w-56 p-2 shadow"
          >
            <li onClick={() => setSortingType("rating")}>
              <a>Rating</a>
            </li>
            <li onClick={() => setSortingType("pages")}>
              <a>Number of pages</a>
            </li>
            <li onClick={() => setSortingType("year")}>
              <a>Publisher year</a>
            </li>
          </ul>
        </div>
      </div>

      <Tabs>
        <TabList>
          <Tab>Read Books</Tab>
          <Tab>Wishlist Books</Tab>
        </TabList>

        <TabPanel>
          <ListedReadList sortingType={sortingType} />
        </TabPanel>

        <TabPanel>
          <ListedWishList sortingType={sortingType} />
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default Books;
