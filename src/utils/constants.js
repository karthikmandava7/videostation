export const SIDE_MENU_ITEMS = [
  {name:"Home", path: '/'},
  {name:"Shorts", path: '/'},
  {name:"Subscriptions", path: '/'},
  {name:"Sports", path: '/'},
  {name:"Podcasts", path: '/'},
];

export const HOME_BODY_TAGS = [
  "All",
  "Music",
  "Telugu Cinema",
  "Live",
  "News",
  "Web Series",
  "Cricket",
  "Mixes",
  "Trailers",
  "Podcasts",
  "Gaming",
  "Comedy",
  "Tollywood",
  "Stand-up Comedy",
  "Tech",
  "Cooking",
  "Recently Uploaded",
  "Watched",
  "New to you",
];

export const YOUTUBE_DATA_API_KEY = '';
export const POPULAR_VIDEOS = 'https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=IN&key=' + YOUTUBE_DATA_API_KEY;

export const SEARCH_API = 'https://suggestqueries.google.com/complete/search?client=firefox&ds=yt&q=';