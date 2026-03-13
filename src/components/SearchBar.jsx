const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="w-full max-w-4xl mx-auto mt-6">

      <input
        type="text"
        placeholder="Search by author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 text-lg"
      />

    </div>
  );
};

export default SearchBar;