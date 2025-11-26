import Property from "../models/Property.js";

export const createProperty = async (req, res) => {
  try {
    const ownerId = req.user.id; // from token
    const data = req.body;

    const property = await Property.create({
      ...data,
      owner: ownerId
    });

    res.status(201).json({
      message: "Property listed successfully",
      property,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const getAllProperties = async (req, res) => {
  try {
    const filters = {};

    if (req.query.city) filters.city = req.query.city;
    if (req.query.propertyType) filters.propertyType = req.query.propertyType;
    if (req.query.minRent) filters.rent = { $gte: req.query.minRent };
    if (req.query.maxRent) filters.rent = { ...filters.rent, $lte: req.query.maxRent };

    const properties = await Property.find(filters).populate("owner", "name phone email");

    res.json({ count: properties.length, properties });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const getPropertyById = async (req, res) => {
  try {
    const prop = await Property.findById(req.params.id).populate(
      "owner",
      "name phone email"
    );

    if (!prop) return res.status(404).json({ message: "Property not found" });

    res.json(prop);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const getMyProperties = async (req, res) => {
  try {
    const ownerId = req.user.id;
    const props = await Property.find({ owner: ownerId });
    res.json({ properties: props });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const updateProperty = async (req, res) => {
  try {
    const ownerId = req.user.id;
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    if (property.owner.toString() !== ownerId) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const updated = await Property.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({ message: "Property updated", property: updated });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const deleteProperty = async (req, res) => {
  try {
    const ownerId = req.user.id;
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    if (property.owner.toString() !== ownerId) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await property.deleteOne();
    res.json({ message: "Property deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
