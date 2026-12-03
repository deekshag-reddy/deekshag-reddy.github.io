const githubUsername = "deekshag-reddy";
const mediumUsername = "";

const createMediumURL = (username) => `https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@${username}`;
const createGitConnectedURL = (username) => `https://gitconnected.com/v1/portfolio/${username}`;
const gitRepos = (username) => `https://pinned.berrysauce.dev/get/${username}`;
const gitContributionGraph = (username) => `https://ghchart.rshah.org/38C5F3/${username}`;

export const URLs = {
  medium: createMediumURL(mediumUsername),
  gitConnected: createGitConnectedURL(githubUsername),
  gitRepo: gitRepos(githubUsername),
  gitContributionGraph: gitContributionGraph(githubUsername),
  githubProfile: `https://github.com/${githubUsername}`,
  buyMeACoffee: "",
};

export const ALLOWED_HOSTNAMES = ["deekshag-reddy.github.io", "localhost", "127.0.0.1"];
export const isAllowedHost = () => ALLOWED_HOSTNAMES.includes(window.location.hostname);

// The contact form is not used on this site, so there is deliberately no access key here.
export const CONTACT_FORM_ENDPOINT = "";
export const WEB3FORMS_ACCESS_KEY = "";

export const RESUME_URL = "./assets/Deeksha%20Reddy%20Resume%20latest.pdf";

// Optional portrait for the nav avatar + hero. Leave empty to show the monogram / profile card;
// drop a photo into assets/ (e.g. "./assets/profile.jpg") and set it here to use a real portrait.
export const PROFILE_PHOTO = "";
