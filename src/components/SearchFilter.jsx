const SearchFilter = ({ setSearch }) => {
  return (
    <input
      placeholder="Search product..."
      onChange={(e) => setSearch(e.target.value)}
      style={{ marginBottom: 10 }}
    />
  );
};

export default SearchFilter;
