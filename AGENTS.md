# DSA website workflow

The site owner describes changes in plain English. Handle the implementation and Git workflow, and explain results in plain English. Assume no programming or Git knowledge.

## Website changes

1. Check the current branch and working tree with Git before editing. If there are unrelated changes, stop and explain what needs attention. Fetch from GitHub and safely bring the current branch up to date with its upstream. Use a fast-forward when available. If the update cannot be done safely or Git reports conflicts, stop and explain what needs attention. Never discard the owner's uncommitted work, reset the branch, or force-push.
2. Read the relevant code and follow the site's existing patterns. Make the smallest professional, accessible, mobile-friendly change that fulfills the request. Do not invent content, expose private information, or make unrelated changes.
3. Read the project files to determine which checks apply and how to run them. Run the available lint, test, type, and production build checks as appropriate. Fix issues introduced by the change and rerun the affected checks. If a check cannot run, explain why and report its actual status.
4. Review the final diff for accidental edits, secrets, and behavior the change may break. Summarize the change in plain English.
5. Once the applicable checks pass, commit only the requested changes with a clear message and push the current branch to GitHub. If authentication, branch protection, conflicts, or another restriction blocks the push, stop and give the owner the exact next step. Never force-push.
6. Run a separate production deployment only when the owner asks. Tell the owner whether pushing the current branch is likely to trigger an automatic Vercel deployment. Verify a deployment before reporting it as successful.

## Questions and approval

For questions and requests that need no code changes, answer normally without creating a commit or pushing. Ask the owner before taking an irreversible or unusually risky action.
