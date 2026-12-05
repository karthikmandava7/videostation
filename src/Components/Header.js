import { useEffect, useRef, useState } from "react";
import user from "../assets/user.png";
import LeftHeaderPart from "./LeftHeaderPart";
import { SEARCH_API } from "../utils/constants";

const Header = () => {
  const [query, setQuery] = useState("");
  const [showSuggest, setShowSuggest] = useState(false);
  const [results, setResults] = useState(null);
  const dropdownRef = useRef(null);

  const autoSuggest = async (querySearch) => {
    if (!querySearch?.trim()) {
      setShowSuggest(false);
      return;
    }
    const response = await fetch(SEARCH_API + querySearch);
    const data = await response.json();
    if (Array.isArray(data) && data.length >= 2) {
      setResults(data[1]);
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
    <div className="flex p-2 items-center">
      <div className="flex items-center w-1/3">
        <LeftHeaderPart />
      </div>
      <div className="w-1/3">
        <div className="flex justify-center">
          <input
            className="p-2 px-3 bg-black w-full border border-gray-500 rounded-l-3xl hover:border-white"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              openDropdown()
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
              <p key={index} className="p-1 hover:bg-gray-100">{text}</p>
            ))}
          </div>
        )}
      </div>
      <div className="flex w-1/3 justify-end">
        <img src={user} alt="test" className="w-6 md:w-10" />
      </div>
    </div>
  );
};

export default Header;
