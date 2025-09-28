import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAnimeContext } from "../contexts/AnimeContext";

function ItemDetail() {
  const { id } = useParams();
  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { isFavorite, addToFavorites, removeFromFavorites } = useAnimeContext();

  useEffect(() => {
    const fetchAnime = async () => {
      try {
        const response = await fetch(`https://api.jikan.moe/v4/anime/${id}`);
        if (!response.ok) throw new Error("Failed to fetch anime");
        const data = await response.json();
        setAnime(data.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchAnime();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!anime) return <div>No anime found</div>;

  const favorite = isFavorite(anime.mal_id);

  return (
    <div className="anime-detail">
      <h1>{anime.title}</h1>
      <img
        src={anime.images.jpg.large_image_url}
        alt={anime.title}
        className="anime-cover"
      />
      <p>Synopsis: {anime.synopsis}</p>
      <p>Episodes: {anime.episodes || "Unknown"}</p>
      <p>Score: {anime.score || "No rating"}</p>
      <p>
        Year: {anime.year} ({anime.season})
      </p>

      <button
        className={`favorite-btn ${favorite ? "active" : ""}`}
        onClick={() =>
          favorite ? removeFromFavorites(anime.mal_id) : addToFavorites(anime)
        }
      >
        {favorite ? "Remove from Favorites" : "Add to Favorites"}
      </button>
    </div>
  );
}

export default ItemDetail;
