import { Service } from "../models/Service.js";

export async function listServices(req, res) {
  const { search = "", category = "", featured = "" } = req.query;

  const query = {
    isActive: true,
    ...(category && { category }),
    ...(featured === "true" && { isFeatured: true }),
    ...(search && {
      $or: [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } }
      ]
    })
  };

  res.json(await Service.find(query).sort({ createdAt: -1 }));
}

export async function createService(req, res) {
  const service = await Service.create(req.body);
  res.status(201).json(service);
}

export async function updateService(req, res) {
  const service = await Service.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  res.json(service);
}

export async function deleteService(req, res) {
  await Service.findByIdAndDelete(req.params.id);
  res.json({ message: "Service deleted" });
}
