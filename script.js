const form = document.getElementById("search-form");
const input = document.getElementById("username");
const button = document.getElementById("search-button");
const message = document.getElementById("message");
const profile = document.getElementById("profile");
const copyButton = document.getElementById("copy-button");
const repoList = document.getElementById("repo-list");

function showProfile(user) {
  document.getElementById("avatar").src = user.avatar_url;
  document.getElementById("avatar").alt = `Avatar of ${user.login}`;
  document.getElementById("name").textContent = user.name || user.login;
  document.getElementById("link").textContent = `@${user.login}`;
  document.getElementById("link").href = user.html_url;
  document.getElementById("repos").textContent = user.public_repos;
  document.getElementById("followers").textContent = user.followers;
  document.getElementById("following").textContent = user.following;
  document.getElementById("bio").textContent = user.bio || "";
  document.getElementById("location").textContent = user.location ? `Location: ${user.location}` : "";

  const joined = new Date(user.created_at).toLocaleDateString("en-US", { month: "long", year: "numeric" });
  document.getElementById("joined").textContent = `Joined ${joined}`;
  copyButton.textContent = "Copy profile link";
  profile.hidden = false;
}

function showRepos(repos) {
  repoList.innerHTML = "";

  if (repos.length === 0) {
    const item = document.createElement("li");
    item.textContent = "No public repositories to show";
    repoList.appendChild(item);
    return;
  }

  repos.forEach((repo) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    const details = document.createElement("span");

    link.href = repo.html_url;
    link.textContent = repo.name;
    link.target = "_blank";
    link.rel = "noopener";
    details.textContent = `${repo.language || "No language"}, stars: ${repo.stargazers_count}`;

    item.append(link, details);
    repoList.appendChild(item);
  });
}

async function loadRepos(username) {
  const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=5`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Request failed");
    }
    showRepos(await response.json());
  } catch (error) {
    repoList.innerHTML = "<li>Could not load repositories</li>";
  }
}

async function searchUser(username) {
  const url = `https://api.github.com/users/${encodeURIComponent(username)}`;
  const response = await fetch(url);

  if (response.status === 404) {
    throw new Error(`GitHub user not found: ${username}`);
  }

  if (response.status === 403 || response.status === 429) {
    throw new Error("Rate limit reached. Please try again later.");
  }

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const username = input.value.trim();
  profile.hidden = true;
  message.textContent = "";

  if (!username) {
    message.textContent = "Please enter a GitHub username";
    return;
  }

  button.disabled = true;
  button.textContent = "Searching...";

  try {
    const user = await searchUser(username);
    showProfile(user);
    await loadRepos(user.login);
    history.replaceState(null, "", `?user=${encodeURIComponent(user.login)}`);
  } catch (error) {
    if (error instanceof TypeError) {
      message.textContent = "Could not connect to GitHub. Check your internet connection.";
    } else {
      message.textContent = error.message;
    }
  }

  button.disabled = false;
  button.textContent = "Search";
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    copyButton.textContent = "Link copied";
  } catch (error) {
    copyButton.textContent = "Could not copy";
  }
});

const savedUser = new URLSearchParams(window.location.search).get("user");

if (savedUser) {
  input.value = savedUser;
  form.requestSubmit();
}
