function showError(message) {
  console.error(`error: ${message}`);
  process.exitCode = 1;
}

async function main() {
  const username = process.argv[2];

  if (!username) {
    showError("please provide a GitHub username");
    return;
  }

  try {
    const url = `https://api.github.com/users/${encodeURIComponent(username)}`;
    const response = await fetch(url, {
      headers: { "User-Agent": "github-profile-cli" }
    });

    if (response.status === 404) {
      showError(`GitHub user not found: ${username}`);
      return;
    }

    if (response.status === 403 || response.status === 429) {
      showError("GitHub API request was blocked, you may have hit the rate limit. Try again later");
      return;
    }

    if (!response.ok) {
      showError(`GitHub API request failed with status ${response.status}`);
      return;
    }

    const user = await response.json();

    console.log(`Name: ${user.name || "Not provided"}`);
    console.log(`Username: ${user.login}`);
    console.log(`Profile: ${user.html_url}`);
    console.log(`Public repos: ${user.public_repos}`);
    console.log(`Followers: ${user.followers}`);
  } catch (error) {
    showError("could not connect to GitHub, please check your internet connection");
  }
}

main();
