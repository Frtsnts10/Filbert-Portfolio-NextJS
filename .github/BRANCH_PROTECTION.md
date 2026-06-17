# Branch Protection Setup Guide

> **Note:** Branch protection rules must be configured in the GitHub web UI.  
> Follow the steps below to protect the `main` branch of your repository.

---

## Steps

### 1 — Open Branch Protection Rules

1. Go to your repository on GitHub:  
   `https://github.com/Frtsnts10/Filbert-Portfolio-NextJS`
2. Click **Settings** (top navigation bar)
3. In the left sidebar, click **Branches** (under "Code and automation")
4. Click **Add branch ruleset** or **Add classic branch protection rule**

---

### 2 — Configure the Rule

**Branch name pattern:** `main`

Enable the following settings:

| Setting | Value |
|---------|-------|
| **Require a pull request before merging** | ✅ Enabled |
| └─ Required approvals | `1` |
| └─ Dismiss stale reviews on new pushes | ✅ Enabled |
| **Require status checks to pass before merging** | ✅ Enabled |
| └─ Status check: `Lint & Build` | ✅ Add this check |
| └─ Require branches to be up to date | ✅ Enabled |
| **Require conversation resolution before merging** | ✅ Enabled |
| **Do not allow bypassing the above settings** | ✅ Enabled (includes admins) |
| **Restrict who can push to matching branches** | Optional — add yourself only |

> [!IMPORTANT]
> The **`Lint & Build`** status check (from `.github/workflows/ci.yml`) must have run at least once on the `main` branch before it appears in the search box. Push the CI workflow to `main` first, wait for it to complete, then set this up.

---

### 3 — Save the Rule

Click **Create** (or **Save changes**) at the bottom.

---

## Result

Once configured:
- ❌ Nobody (including you) can push directly to `main`
- ✅ All changes must go through a **Pull Request**
- ✅ The CI build must **pass** before a PR can be merged
- ✅ At least **1 review** is required before merging

---

## Working with Protected Branches

```bash
# 1. Create a feature branch
git checkout -b feature/my-changes

# 2. Make changes, commit
git add .
git commit -m "feat: my new feature"

# 3. Push the branch
git push origin feature/my-changes

# 4. Open a Pull Request on GitHub
# 5. Wait for CI to pass, then merge
```
