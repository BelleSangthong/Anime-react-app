import { useAnimeContext } from "../contexts/AnimeContext";
import AnimeCard from "../components/AnimeCard";
import '../css/Favorites.css'

function Favorites() {
  const { favorites, removeFavorite } = useAnimeContext();

  if (favorites && favorites.length > 0) {
    return (
      <div className="favorites">
        <h2>Your Favorites</h2>
        <div className="animes-grid">
          {favorites.map((anime) => (
            <AnimeCard
              anime={anime}
              key={anime.mal_id}
              isFavorite={true}
              onRemoveFavorite={removeFavorite}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-empy">
      <h2>No favorite Anime yet</h2>
      <p>Start adding animes to your favorite</p>
    </div>
  );
}

export default Favorites;
