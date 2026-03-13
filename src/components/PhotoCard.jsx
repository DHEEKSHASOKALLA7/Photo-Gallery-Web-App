const PhotoCard = ({ photo, isFav, toggleFav }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">

      <img
        src={`https://picsum.photos/id/${photo.id}/300/200`}
        alt={photo.author}
        className="w-full h-40 object-cover"
      />

      <div className="flex justify-between items-center p-3">

        <p className="text-sm font-semibold truncate">
          {photo.author}
        </p>

        <button
          onClick={() => toggleFav(photo.id)}
          className="text-xl"
        >
          {isFav ? "❤️" : "🤍"}
        </button>

      </div>

    </div>
  );
};

export default PhotoCard;