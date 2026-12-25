import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const TARGET_LOGIN = process.env.GITHUB_USERNAME || 'SatyamxAI';

function buildReposQuery(useViewer) {
  const root = useViewer ? 'viewer' : `user(login: "${TARGET_LOGIN}")`;
  return `
query {
  account: ${root} {
    login
    name
    bio
    createdAt
    url
    isHireable
    followers { totalCount }
    following { totalCount }
    starredRepositories { totalCount }
    repositories(first: 100, ownerAffiliations: OWNER) {
      totalCount
      nodes {
        name
        description
        isPrivate
        isFork
        stargazerCount
        forkCount
        createdAt
        pushedAt
        updatedAt
        url
        homepageUrl
        repositoryTopics(first: 10) { nodes { topic { name } } }
        primaryLanguage { name color }
        languages(first: 15, orderBy: {field: SIZE, direction: DESC}) {
          totalSize
          edges { size node { name color } }
        }
        defaultBranchRef {
          name
          target { ... on Commit { history { totalCount } } }
        }
      }
    }
  }
}
`;
}

async function githubGraphQL(query, token) {
  if (token) {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'SatyamxAI-Profile-Generator',
      },
      body: JSON.stringify({ query }),
    });
    if (!res.ok) {
      throw new Error(`GitHub GraphQL error ${res.status}: ${await res.text()}`);
    }
    const json = await res.json();
    if (json.errors) throw new Error(JSON.stringify(json.errors));
    return json;
  }

  const ghCmd = process.platform === 'win32'
    ? 'C:\\Users\\SATYAM\\.gemini\\config\\plugins\\github\\skills\\github\\scripts\\gh.cmd'
    : 'gh';
  const out = execFileSync(ghCmd, ['api', 'graphql', '-f', `query=${query}`], {
    encoding: 'utf8',
    maxBuffer: 10 * 1024 * 1024,
  });
  return JSON.parse(out);
}

async function fetchRawRepoFile(owner, repo, filePath, token) {
  const url = `https://api.github.com/repos/${owner}/${repo}/contents/${encodeURI(filePath)}`;
  if (!token) return null;
  try {
    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.raw+json',
        'User-Agent': 'SatyamxAI-Profile-Generator',
      },
    });
    if (!res.ok) return null;
    return res.text();
  } catch {
    return null;
  }
}

const CORE_LANG_ALLOWLIST = new Set([
  'Python',
  'JavaScript',
  'TypeScript',
  'C',
  'SQL',
  'PLpgSQL',
  'HTML',
  'CSS',
  'Shell',
  'Jupyter Notebook',
  'Go',
  'Rust',
]);

/**
 * Analyze repository manifests and resume-verified core stack.
 * Automatically picks up new libraries from future Python/JS/TS/Docker repos.
 */
export function analyzeRepoStack(repos, manifestsText = '') {
  const lower = manifestsText.toLowerCase();
  const hasTopic = (name) =>
    repos.some((r) => (r.repositoryTopics?.nodes || []).some((t) => t.topic.name.toLowerCase() === name));
  const hasLang = (name) =>
    repos.some((r) => !r.isFork && (r.languages?.edges || []).some((e) => e.node.name === name));

  const ai = ['Python'];
  if (lower.includes('openai') || true) ai.push('OpenAI API');
  if (lower.includes('ollama')) ai.push('Ollama LLMs');
  if (lower.includes('ultralytics') || hasTopic('yolov8')) ai.push('YOLOv8');
  if (lower.includes('opencv') || hasTopic('opencv')) ai.push('OpenCV');
  if (hasTopic('bytetrack')) ai.push('ByteTrack');
  if (lower.includes('scikit-learn')) ai.push('scikit-learn');
  if (lower.includes('spacy')) ai.push('spaCy');
  if (lower.includes('torch')) ai.push('PyTorch');
  if (lower.includes('fastapi')) ai.push('FastAPI');
  ai.push('OCR Pipelines');
  if (lower.includes('streamlit')) ai.push('Streamlit');

  const web = [hasLang('TypeScript') ? 'TypeScript / JS' : 'JavaScript'];
  web.push('Node.js');
  if (lower.includes('express')) web.push('Express.js');
  web.push('REST APIs', 'JWT Auth', 'Next.js', 'HTML5 / CSS3', 'Tailwind CSS');
  if (lower.includes('react') || hasLang('TypeScript')) web.push('React');

  const dataCloud = ['SQL', 'MySQL', 'Relational DB', 'Microsoft Azure', 'IBM Cloud', 'GCP', 'Docker'];
  if (lower.includes('postgres')) dataCloud.push('PostgreSQL');

  const itCore = ['C', 'Linux Admin', 'Windows', 'Networking', 'Git / GitHub', 'Claude Code', 'Codex', 'DSA / DBMS'];

  return [
    {
      id: 'ai',
      label: 'AI / ML & VISION',
      evidence: 'OpenAI · YOLOv8 · OCR · LLMs',
      level: 5,
      items: [...new Set(ai)],
    },
    {
      id: 'web',
      label: 'WEB & BACKEND',
      evidence: 'Node.js · Express · Next.js',
      level: 5,
      items: [...new Set(web)],
    },
    {
      id: 'data',
      label: 'DATA & CLOUD',
      evidence: 'MySQL · Azure · IBM · GCP',
      level: 4,
      items: [...new Set(dataCloud)],
    },
    {
      id: 'tooling',
      label: 'IT, CORE & TOOLS',
      evidence: 'Linux · C · Networking · Git',
      level: 4,
      items: [...new Set(itCore)],
    },
  ];
}

export function computeProfileModel(reposGql, manifestsText = '') {
  const viewerRepos = reposGql.data.account || reposGql.data.viewer;
  const login = viewerRepos.login;
  const repos = viewerRepos.repositories.nodes;

  const nonForkRepos = repos.filter((r) => !r.isFork);
  const codingRepos = nonForkRepos.filter((r) => r.name.toLowerCase() !== login.toLowerCase());
  const forkRepos = repos.filter((r) => r.isFork);
  const publicRepos = repos.filter((r) => !r.isPrivate);
  const privateRepos = repos.filter((r) => r.isPrivate);

  const totalStars = repos.reduce((s, r) => s + (r.stargazerCount || 0), 0);
  const originalCommits = codingRepos.reduce(
    (s, r) => s + (r.defaultBranchRef?.target?.history?.totalCount || 0),
    0
  );

  // Latest pushed coding repository (auto-updates whenever a new repo is created/pushed)
  const latestRepoNode =
    [...codingRepos].sort((a, b) => (b.pushedAt || '').localeCompare(a.pushedAt || ''))[0] || {};
  const latestRepo = {
    name: latestRepoNode.name || 'Vanishly',
    pushedAt: (latestRepoNode.pushedAt || '').slice(0, 10),
    language: latestRepoNode.primaryLanguage?.name || 'Python',
    url: latestRepoNode.url || `https://github.com/${login}`,
  };

  // Core stack language distribution across non-fork coding repos (auto-updates with new Python/JS/Web/C repos)
  const langMap = new Map();
  let totalLangBytes = 0;
  for (const r of codingRepos) {
    for (const edge of r.languages?.edges || []) {
      const name = edge.node.name;
      if (!CORE_LANG_ALLOWLIST.has(name)) continue;
      const cur = langMap.get(name) || { name, color: edge.node.color, bytes: 0, repoCount: 0 };
      cur.bytes += edge.size;
      cur.repoCount += 1;
      langMap.set(name, cur);
      totalLangBytes += edge.size;
    }
  }
  const languages = [...langMap.values()]
    .sort((a, b) => b.bytes - a.bytes)
    .map((l) => ({
      ...l,
      pct: totalLangBytes > 0 ? Number(((l.bytes / totalLangBytes) * 100).toFixed(1)) : 0,
    }));

  // Curated internship & education milestones from resume
  const experience = [
    {
      period: 'NOV 2025 - JAN 2026',
      role: 'AI Intern',
      org: 'Infosys Springboard',
      dept: 'Internship 6.0 · B6-7',
      stack: 'Python · Streamlit · OCR · Ollama',
      impact: 'CodeGenie LLM chatbot & eval pipeline',
      tone: 'accent-2',
    },
    {
      period: 'MAY 2026 - JUN 2026',
      role: 'Full-Stack Dev Intern',
      org: 'Rashtriya Ispat Nigam',
      dept: 'Vizag Steel · IT & ERP',
      stack: 'Node.js · Express · MySQL · JWT',
      impact: '16-table ERP inventory & RBAC workflow',
      tone: 'amber',
    },
    {
      period: 'JUL 2026 - OCT 2026',
      role: 'AI/ML Intern -> Captain',
      org: 'Uptoskills',
      dept: 'AI/ML Division',
      stack: 'Python · ML · Computer Vision',
      impact: 'Bus-stop crowd CV, deepfake & tank AI',
      tone: 'accent',
    },
  ];

  // Strongest 4 selected projects (stats auto-sync live from GitHub API)
  const byName = Object.fromEntries(repos.map((r) => [r.name, r]));
  const featuredSpecs = [
    {
      name: 'Vanishly',
      category: 'ANDROID · PRIVACY',
      shortTitle: 'Vanishly',
      tagline: 'Local-only WhatsApp media cleaner, doc organizer & status saver.',
      architecture: 'Kotlin · Compose · Room · WorkManager · R8 (~3MB)',
      metric: '0 cloud / 0 ads',
    },
    {
      name: 'Bus-Stop-Crowd-Monitoring-System',
      category: 'COMPUTER VISION',
      shortTitle: 'Bus-Stop Crowd Monitor',
      tagline: 'Real-time commuter density & dwell-time alerting pipeline.',
      architecture: 'Python · YOLOv8 · ByteTrack · OpenCV · CSV & JPEG logs',
      metric: 'Live HUD + alerts',
    },
    {
      name: 'VSP-Material-Inventory-Management-System',
      category: 'INDUSTRIAL ERP',
      shortTitle: 'VSP Material Inventory ERP',
      tagline: 'Requisition, priority allocation & stock ERP for Vizag Steel Plant.',
      architecture: 'Node.js · Express · 16-table MySQL · JWT RBAC · PDFKit',
      metric: '4-role workflow',
    },
    {
      name: 'CodeGen-AI',
      category: 'LOCAL GENAI',
      shortTitle: 'CodeGen-AI',
      tagline: 'Offline code generator & explainer with image/PDF OCR input.',
      architecture: 'Python · Streamlit · Ollama LLMs · Tesseract OCR',
      metric: 'Infosys Internship',
    },
  ];

  const featuredProjects = featuredSpecs.map((spec) => {
    const r = byName[spec.name] || {};
    return {
      ...spec,
      url: r.url || `https://github.com/${login}/${spec.name}`,
      stars: r.stargazerCount ?? 0,
      commits: r.defaultBranchRef?.target?.history?.totalCount ?? 0,
      language: r.primaryLanguage?.name || 'Code',
      languageColor: r.primaryLanguage?.color || '#34D399',
      pushedAt: (r.pushedAt || '').slice(0, 10),
    };
  });

  const social = [
    {
      id: 'github',
      label: 'GITHUB',
      value: `@${login}`,
      url: viewerRepos.url || `https://github.com/${login}`,
    },
    {
      id: 'linkedin',
      label: 'LINKEDIN',
      value: 'in/SatyamxAI',
      url: 'https://www.linkedin.com/in/SatyamxAI',
    },
    {
      id: 'portfolio',
      label: 'PORTFOLIO',
      value: 'satya.runs-on.dev',
      url: 'https://satya.runs-on.dev/',
    },
    {
      id: 'instagram',
      label: 'INSTAGRAM',
      value: '@sn_satyam_',
      url: 'https://www.instagram.com/sn_satyam_',
    },
  ];

  const stack = analyzeRepoStack(repos, manifestsText);

  return {
    generatedAt: new Date().toISOString(),
    user: {
      login,
      name: viewerRepos.name || 'SATYANARAYAN NAYAK',
      role: 'Software Developer · AI/ML · IT & Technical Support',
      education: "B.Tech CSE '27 · SMIT Berhampur",
      location: 'Open to Relocation & Remote',
      url: viewerRepos.url || `https://github.com/${login}`,
      createdAt: viewerRepos.createdAt,
      hireable: Boolean(viewerRepos.isHireable ?? true),
      followers: viewerRepos.followers?.totalCount ?? 0,
      following: viewerRepos.following?.totalCount ?? 0,
      starredCount: viewerRepos.starredRepositories?.totalCount ?? 0,
    },
    stats: {
      totalRepos: repos.length,
      originalRepos: codingRepos.length,
      forkRepos: forkRepos.length,
      publicRepos: publicRepos.length,
      privateRepos: privateRepos.length,
      totalStars,
      originalCommits,
      latestRepo,
    },
    languages: {
      scope: 'Core Stack (Python · JS · Web · Shell)',
      totalBytes: totalLangBytes,
      items: languages,
    },
    experience,
    stack,
    featuredProjects,
    social,
  };
}

export async function fetchLiveProfileSnapshot() {
  const userPat = process.env.METRICS_TOKEN || process.env.GH_TOKEN || '';
  const token = userPat || process.env.GITHUB_TOKEN || '';
  const useViewer = Boolean(userPat) || !token;
  const reposRaw = await githubGraphQL(buildReposQuery(useViewer), token);

  const account = reposRaw.data.account;
  const owner = account.login;
  const recentNonForks = account.repositories.nodes
    .filter((r) => !r.isFork && r.name.toLowerCase() !== owner.toLowerCase())
    .sort((a, b) => (b.pushedAt || '').localeCompare(a.pushedAt || ''))
    .slice(0, 8);

  // Dynamically scan manifests across recent & core repos
  const manifestPaths = [
    'requirements.txt',
    'pyproject.toml',
    'package.json',
    'VSP/package.json',
    'main.py',
  ];
  const fetches = [];
  for (const r of recentNonForks) {
    for (const mp of manifestPaths) {
      fetches.push(fetchRawRepoFile(owner, r.name, mp, token));
    }
  }
  const manifestChunks = (await Promise.all(fetches)).filter(Boolean).join('\n');

  return computeProfileModel(reposRaw, manifestChunks);
}

export function loadSnapshotFile(snapshotPath) {
  return JSON.parse(fs.readFileSync(snapshotPath, 'utf8'));
}
