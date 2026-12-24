// Edit the text inside quotation marks. Use \n to start a new line.
// Project field values: "aerospace", "mathematics", "data".
// For research, replace [] with entries like [{ "title":"...", "summary":"...", "url":"https://..." }].
const portfolio = {
  "name": "Ahmad\nAhmouda",
  "eyebrow": "Aerospace & applied mathematics",
  "lead": "I use simulation and data to study airflow, detect changes in noisy signals and forecast demand.",
  "place": "Kaunas, Lithuania",
  "zone": "Europe/Vilnius",
  "workTitle": "Selected work",
  "projects": [
    {
      "title": "Airflow around a propeller",
      "category": "Fluid dynamics",
      "summary": "How closely does simulated airflow match a physical experiment?",
      "detail": "I compare pressure measurements with computational fluid dynamics results for a rotating propeller. Matching the measurement positions to the simulation lets me see where the two agree and where the model needs a closer look.",
      "art": "flow",
      "url": "",
      "field": "aerospace"
    },
    {
      "title": "Detecting sudden changes",
      "category": "Time series",
      "summary": "Finding a shift in a noisy signal without mistaking every fluctuation for a change.",
      "detail": "I generated signals with known changes in their mean, then compared a simple threshold with the PELT algorithm. I varied the penalty for each extra change and tracked missed changes, false alarms and location errors. The experiment shows why the choice of penalty matters.",
      "art": "signal",
      "url": "",
      "field": "mathematics"
    },
    {
      "title": "What drives bad reviews?",
      "category": "Data analysis",
      "summary": "A study of delivery timing and customer ratings across 95,824 marketplace orders.",
      "detail": "I joined nine tables using SQL and compared review rates in Python. Low ratings appeared in 54.1% of late orders and 9.2% of on-time orders. Even among on-time deliveries, orders involving multiple sellers stood out for further investigation.",
      "art": "bars",
      "url": "https://github.com/DolaJrX/Data/tree/main/olist-bad-reviews",
      "field": "data"
    }
  ],
  "aboutTitle": "About me",
  "bio": "I studied aviation engineering and I’m now working toward a master’s in applied mathematics at Kaunas University of Technology.\n\nMy starting point is often a mismatch between a model and a measurement. I like figuring out whether the difference comes from the assumptions, the data or the way we asked the question.",
  "contactTitle": "Let’s talk.",
  "email": "",
  "linkedin": "https://www.linkedin.com/in/ahmad-ahmouda/",
  "github": "https://github.com/DolaJrX",
  "research": []
};
