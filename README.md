# GitHub Profile Viewer

A Node.js CLI and a simple web app that show the public profile details of a GitHub user.

Project idea: https://roadmap.sh/projects/nodejs-github-profile-details

## Requirements

Node.js 18 or above. No external packages.

## Usage

```bash
node github-profile.js octocat
```

```
Name: The Octocat
Username: octocat
Profile: https://github.com/octocat
Public repos: 8
Followers: 20000
```

## Web app

Open `index.html` in a browser, type a username and click Search. It calls the GitHub API directly, so no server is needed.

- Profile with bio, location, join date, followers and following
- Five recently updated repositories
- Shareable link such as `?user=octocat`
- Dark mode based on system settings

## Errors

A missing username, an unknown user, rate limits and network problems print a message to `stderr` and exit with a non-zero code.
