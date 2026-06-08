function MovieCard({ movie }) {
  return (
    <div
      style={{
        margin: 15,
        width: 160,
        background: "#1c1c1c",
        padding: 10,
        borderRadius: 10
      }}
    >
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : ""}
        width="150"
        style={{ borderRadius: 8 }}
      />
      <h4>{movie.Title}</h4>
      <p>{movie.Year}</p>
    </div>
  );
}

export default MovieCard;