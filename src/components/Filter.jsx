function Filter({
  title,
  setTitle,
  rating,
  setRating,
}) {
  return (
    <div className="filter">
      <input
        type="text"
        placeholder="Rechercher par titre..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        min="0"
        max="10"
        step="0.1"
        placeholder="Note minimale"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />
    </div>
  );
}

export default Filter;