export async function ghUpload(path, buf) {
  const repo = process.env.GITHUB_REPO, branch = process.env.GITHUB_BRANCH || 'main';
  const r = await fetch(`https://api.github.com/repos/${repo}/contents/${path}`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json', 'User-Agent': 'shrikant-sbs' },
    body: JSON.stringify({ message: `upload ${path}`, content: buf.toString('base64'), branch }),
  });
  if (!r.ok) throw new Error('GitHub upload failed: ' + r.status);
  return `https://raw.githubusercontent.com/${repo}/${branch}/${path}`;
}
