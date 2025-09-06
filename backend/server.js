import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const API_BASE = "https://api.semanticscholar.org/graph/v1/paper/";

// Fetch paper details by DOI
app.get("/api/paper/:doi", async (req, res) => {
  try {
    const { doi } = req.params;
    const url = `${API_BASE}DOI:${doi}?fields=title,year,citationCount,references.title,citations.title`;

    const response = await fetch(url);
    if (!response.ok) {
      return res.status(404).json({ error: "Paper not found" });
    }

    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
