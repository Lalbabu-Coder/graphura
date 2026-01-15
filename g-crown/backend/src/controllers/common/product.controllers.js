import productModel from "../../models/common/product.models.js";
import { ApiError } from "../../utils/api-error.js";
import { ApiResponse } from "../../utils/api-response.js";

/* =========================
   🔍 NORMALIZE SEARCH QUERY
   - lowercase
   - multi-word
   - plural handling (rings → ring)
========================= */
const normalizeQuery = (q = "") =>
  q
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .map((word) => (word.endsWith("s") ? word.slice(0, -1) : word))
    .filter(Boolean);

/* =========================
   🔍 SEARCH PRODUCTS (FINAL)
========================= */
const searchProducts = async (req, res) => {
  try {
    const { search, category } = req.query;

    // ❌ No query provided
    if (!search && !category) {
      return res.status(200).json(
        new ApiResponse(200, { count: 0, data: [] }, "Empty search query")
      );
    }

    const query = {};

    /* 🔍 SEARCH TEXT */
    if (search && search.trim()) {
      const keywords = normalizeQuery(search);

      query.$and = keywords.map((word) => ({
        $or: [
          { name: { $regex: word, $options: "i" } },
          { description: { $regex: word, $options: "i" } },
          { category: { $regex: word, $options: "i" } },
          { material: { $regex: word, $options: "i" } }, // ✅ MongoDB field
        ],
      }));
    }

    /* 🔍 CATEGORY FILTER */
    if (category && category.trim()) {
      query.category = { $regex: `^${category}$`, $options: "i" };
    }

    const products = await productModel
      .find(query)
      .sort({ createdAt: -1 });

    return res.status(200).json(
      new ApiResponse(
        200,
        {
          count: products.length,
          data: products,
        },
        "Search results fetched"
      )
    );
  } catch (err) {
    console.error("Search error:", err);
    return res.status(500).json(
      new ApiError(500, err.message || "Search failed")
    );
  }
};

export { searchProducts };
