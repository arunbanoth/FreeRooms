import Favorite from "../models/Favorite.js";

export const addFavorite = async (req, res) => {
  try {
    const userId = req.user.id;
    const { propertyId } = req.body;

    const fav = await Favorite.findOneAndUpdate(
      { user: userId, property: propertyId },
      {},
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    res.status(201).json({ message: "Added to favorites", favorite: fav });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const getFavorites = async (req, res) => {
  try {
    const userId = req.user.id;
    const favs = await Favorite.find({ user: userId }).populate("property");
    res.json({ favorites: favs });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const removeFavorite = async (req, res) => {
  try {
    const userId = req.user.id;
    const propertyId = req.params.propertyId;

    await Favorite.findOneAndDelete({ user: userId, property: propertyId });
    res.json({ message: "Removed from favorites" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
