const form = document.getElementById("search-form");
const input = document.getElementById("username");
const button = document.getElementById("search-button");
const message = document.getElementById("message");
const profile = document.getElementById("profile");

function showProfile(user) {
  document.getElementById("avatar").src = user.avatar_url;
  document.getElementById("avatar").alt = `Avatar of ${user.login}`;
  document.getElementById("name").textContent = user.name || user.login;
  document.getElementById("link").textContent = `@${user.login}`;
  document.getElementById("link").href = user.html_url;
  document.getElementById("repos").textContent = user.public_repos;
  document.getElementById("followers").textContent = user.followers;
  profile.hidden = false;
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
