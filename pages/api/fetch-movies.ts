const resp = await fetch(
  `https://moviesdatabase.p.rapidapi.com/titles?year=${year || date.getFullYear()}&sort=year.decr&limit=12&page=${page}&${genre && `genre=${genre}`}`,
  {
    headers: {
      "x-rapidapi-host": "moviesdatabase.p.rapidapi.com",
      "x-rapidapi-key": `${process.env.MOVIE_API_KEY}`,
    },
  }
);
