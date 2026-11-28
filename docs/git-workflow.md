# Git and GitHub workflow

Create a repository named `futuregram` and maintain:

- `main`
- `develop`
- `feature/home-feed`
- `feature/user-profile`
- `feature/create-post`
- `feature/notifications`
- `feature/devops`

## Recommended workflow

1. Branch from `develop`: `git switch -c feature/example develop`.
2. Make a focused change and commit with a meaningful message.
3. Push the branch: `git push -u origin feature/example`.
4. Open a Pull Request into `develop`.
5. Require at least one review and passing Jenkins validation.
6. Merge to `develop`, then promote reviewed code to `main`.
7. Protect `main` against direct pushes and require PR approval.

## Demonstrated conflict recovery

For a merge conflict:

1. Merge or rebase the target branch into the feature branch.
2. Resolve only the conflicting lines.
3. Run tests.
4. Commit the resolution and push.
5. Ask the reviewer to confirm that unrelated changes were not removed.
