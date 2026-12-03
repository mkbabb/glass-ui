# reword.py <tree> <branch> <path> <old-file> <new-file>: replace one exact passage in one
# file on a branch's tip and amend that tip, with git plumbing only (a scratch index; the
# worktree and HEAD are not touched). Build round 3 used it while a build waited on the tree.
import os, subprocess, sys, tempfile

tree, branch, path, old_f, new_f = sys.argv[1:6]
old, new = open(old_f).read(), open(new_f).read()
git = lambda *a, **k: subprocess.run(["git", "-C", tree, *a], check=True, capture_output=True, text=True, **k).stdout
src = git("show", f"{branch}:{path}")
assert src.count(old) == 1, f"{branch}:{path} has the passage {src.count(old)} times"
blob = subprocess.run(["git", "-C", tree, "hash-object", "-w", "--stdin"], input=src.replace(old, new), check=True, capture_output=True, text=True).stdout.strip()
mode = git("ls-tree", branch, path).split()[0]
with tempfile.TemporaryDirectory() as d:
    env = {**os.environ, "GIT_INDEX_FILE": os.path.join(d, "idx")}
    run = lambda *a, **k: subprocess.run(["git", "-C", tree, *a], check=True, capture_output=True, text=True, env=env, **k).stdout.strip()
    run("read-tree", branch)
    run("update-index", "--cacheinfo", f"{mode},{blob},{path}")
    t = run("write-tree")
parent = git("rev-parse", f"{branch}~1").strip()
msg = git("log", "-1", "--format=%B", branch)
env = {**os.environ, "GIT_AUTHOR_NAME": "seat", "GIT_AUTHOR_EMAIL": "seat@local", "GIT_COMMITTER_NAME": "seat", "GIT_COMMITTER_EMAIL": "seat@local"}
c = subprocess.run(["git", "-C", tree, "commit-tree", t, "-p", parent, "-m", msg.strip()], check=True, capture_output=True, text=True, env=env).stdout.strip()
git("update-ref", f"refs/heads/{branch}", c)
print(branch, c[:7])
