import { useAnimeContext } from "../contexts/AnimeContext";
import { Link } from "react-router-dom";
import '../css/AnimeCard.css'

function AnimeCard({ anime }) {
  const { isFavorite, addToFavorites, removeFromFavorites } = useAnimeContext();
  const favorite = isFavorite(anime.mal_id);

  function onFavoriteClick(e) {
    e.preventDefault();
    if (favorite) removeFromFavorites(anime.mal_id);
    else addToFavorites(anime);
  }

  return (
    <Link to={`/item/${anime.mal_id}`} className="anime-card">
      <div className="anime-poster">
        <img src={anime.images.jpg.image_url} alt={anime.title} />
        <div className="anime-overlay">
          <button
            className={`favorite-btn ${favorite ? "active" : ""}`}
            onClick={onFavoriteClick}
          >
            {favorite ? "Remove from favorite" : "Favorite"}
          </button>
        </div>
      </div>
      <div className="anime-info">
        <h3>{anime.title}</h3>
        <p>{anime.aired?.from?.split("T")[0]}</p>
      </div>
    </Link>
  );
}

export default AnimeCard;
