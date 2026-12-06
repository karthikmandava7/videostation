import React, { useEffect, useRef, useState } from "react";
import { SEARCH_API } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { cacheSearch } from "../store/searchSlice";

const SearchBar = () => {
  const dispatch = useDispatch();
  const searchData = useSelector((store) => store.searchData);
  const [query, setQuery] = useState("");
  const [showSuggest, setShowSuggest] = useState(false);
  const [results, setResults] = useState(null);
  const dropdownRef = useRef(null);

  const autoSuggest = async (querySearch) => {
    if (!querySearch?.trim()) {
      setShowSuggest(false);
      return;
    }
    if (searchData && searchData[query]) {
      setResults(searchData[query]);
      return;
    }
    const response = await fetch(SEARCH_API + querySearch);
    const data = await response.json();
    if (Array.isArray(data) && data.length >= 2) {
      setResults(data[1]);
      dispatch(cacheSearch({ [query]: data[1] }));
    }
  };

  const openDropdown = () => {
    if (!showSuggest) {
      setShowSuggest(true);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      autoSuggest(query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (!showSuggest) return;
    const handleScroll = (event) => {
      if (dropdownRef.current && dropdownRef.current.contains(event.target)) {
        return;
      }
      setShowSuggest(false);
    };
    window.addEventListener("scroll", handleScroll, {
      capture: true,
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll, { capture: true });
    };
  }, [showSuggest]);

  return (
    <div>
      <div className="flex justify-center">
        <input
          className="p-2 px-3 bg-black w-full border border-gray-500 rounded-l-3xl hover:border-white"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            openDropdown();
          }}
          onFocus={() => setShowSuggest(true)}
          onBlur={() => setShowSuggest(false)}
        />
        <button className="p-2 px-3 bg-gray-400 bg-opacity-30 rounded-r-3xl border border-gray-500">
          🔍
        </button>
      </div>
      {showSuggest && results && (
        <div
          className="fixed bg-white text-black mt-1 ml-2 p-2 rounded-md w-1/4"
          ref={dropdownRef}
        >
          {results.map((text, index) => (
            <p key={index} className="p-1 hover:bg-gray-100">
              {text}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
