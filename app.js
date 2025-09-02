const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch'); // npm install node-fetch@2

const app = express();
app.use(cors());

// Restaurants route
app.get('/api/restaurants', async (req, res) => {
  const response = await fetch(
    "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7041&lng=77.1025",
    {
      headers: {
        "User-Agent": "Mozilla/5.0",
        "Accept": "application/json, text/plain, */*",
        "Accept-Language": "en-US,en;q=0.9",
        "Referer": "https://www.swiggy.com/",
        "Origin": "https://www.swiggy.com"
      }
    }
  );
  const data = await response.json();
  res.json(data);
});

// Menu route
app.get('/api/menu/:restaurantId', async (req, res) => {
  const { restaurantId } = req.params;
  const MENU_API = `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.57467&lng=77.35605&restaurantId=${restaurantId}`;

  const response = await fetch(MENU_API, {
    headers: {
      "User-Agent": "Mozilla/5.0",
      "Accept": "application/json, text/plain, */*",
      "Accept-Language": "en-US,en;q=0.9",
      "Referer": "https://www.swiggy.com/",
      "Origin": "https://www.swiggy.com"
    }
  });
  const data = await response.json();
  res.json(data);
});

app.listen(5000, () => console.log("✅ Server running on port 5000"));
