# GitHub Profile Details

A small Node.js CLI that prints the public profile details of a GitHub user.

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

## Errors

A missing username, an unknown user, rate limits and network problems print a message to `stderr` and exit with a non-zero code.
