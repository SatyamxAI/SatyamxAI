import fs from 'node:fs';
import path from 'node:path';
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
    status { message }
    followers { totalCount }
    following { totalCount }
    starredRepositories { totalCount }
    gists { totalCount }
    socialAccounts(first: 10) {
      nodes { provider displayName url }
    }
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

function buildContribQuery(currentYear, useViewer) {
  const root = useViewer ? 'viewer' : `user(login: "${TARGET_LOGIN}")`;
  const yearBlocks = [];
  for (let y = 2023; y <= currentYear; y++) {
    const from = y === 2023 ? '2023-08-01T00:00:00Z' : `${y}-01-01T00:00:00Z`;
    const to = `${y}-12-31T23:59:59Z`;
    yearBlocks.push(`
      y${y}: contributionsCollection(from: "${from}", to: "${to}") {
        totalCommitContributions
        totalIssueContributions
        totalPullRequestContributions
        totalPullRequestReviewContributions
        totalRepositoryContributions
        restrictedContributionsCount
        contributionCalendar {
          totalContributions
          weeks { contributionDays { contributionCount date } }
        }
      }
    `);
  }
  return `
    query {
      account: ${root} {
        ${yearBlocks.join('\n')}
        recent: contributionsCollection {
          startedAt
          endedAt
          totalCommitContributions
          totalIssueContributions
          totalPullRequestContributions
          totalPullRequestReviewContributions
          totalRepositoryContributions
          restrictedContributionsCount
          contributionCalendar {
            totalContributions
            weeks { contributionDays { contributionCount date weekday } }
          }
        }
        pullRequests(first: 1) { totalCount }
        issues(first: 1) { totalCount }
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

  // Fallback to gh CLI if installed locally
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
  if (token) {
    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.raw+json',
        'User-Agent': 'SatyamxAI-Profile-Generator',
      },
    });
    if (!res.ok) return null;
    return res.text();
  }
  return null;
}

/**
 * Analyze repository manifests and languages to derive a grounded technology stack.
 */
export function analyzeRepoStack(repos, manifests = {}) {
  const hasTopic = (name) =>
    repos.some((r) => (r.repositoryTopics?.nodes || []).some((t) => t.topic.name.toLowerCase() === name));
  const hasLang = (name) =>
    repos.some((r) => (r.languages?.edges || []).some((e) => e.node.name === name));

  const vanishlyToml = manifests.vanishlyToml || '';
  const veilToml = manifests.veilToml || '';
  const busReqs = manifests.busReqs || '';
  const foodReqs = manifests.foodReqs || '';
  const vspPkg = manifests.vspPkg || '';
  const studifyPub = manifests.studifyPub || '';
  const codegenPy = manifests.codegenPy || '';

  const mobile = [];
  if (hasLang('Kotlin')) mobile.push('Kotlin');
  if (vanishlyToml.includes('compose') || veilToml.includes('compose')) mobile.push('Jetpack Compose');
  if (vanishlyToml.includes('material3')) mobile.push('Material 3');
  if (vanishlyToml.includes('room-runtime') || veilToml.includes('room')) mobile.push('Room DB');
  if (vanishlyToml.includes('camera')) mobile.push('CameraX');
  if (vanishlyToml.includes('work-runtime')) mobile.push('WorkManager');
  if (vanishlyToml.includes('datastore')) mobile.push('DataStore');
  if (hasLang('Dart')) mobile.push('Flutter / Dart');
  if (studifyPub.includes('riverpod')) mobile.push('Riverpod');
  if (studifyPub.includes('hive')) mobile.push('Hive');

  const ai = [];
  if (hasLang('Python')) ai.push('Python');
  if (busReqs.includes('ultralytics') || hasTopic('yolov8')) ai.push('YOLOv8');
  if (busReqs.includes('opencv') || hasTopic('opencv')) ai.push('OpenCV');
  if (hasTopic('bytetrack')) ai.push('ByteTrack');
  if (foodReqs.includes('scikit-learn')) ai.push('scikit-learn');
  if (foodReqs.includes('spacy')) ai.push('spaCy');
  if (codegenPy.includes('ollama')) ai.push('Ollama LLMs');
  if (codegenPy.includes('streamlit')) ai.push('Streamlit');
  if (codegenPy.includes('pytesseract')) ai.push('Tesseract OCR');

  const web = [];
  if (hasLang('JavaScript')) web.push('JavaScript');
  if (vspPkg.includes('"express"')) web.push('Node.js / Express');
  if (vspPkg.includes('"mysql2"')) web.push('MySQL');
  if (vspPkg.includes('"jsonwebtoken"')) web.push('JWT / RBAC');
  if (hasLang('HTML') && hasLang('CSS')) web.push('HTML5 / CSS3');
  if (vspPkg.includes('"pdfkit"')) web.push('PDFKit');
  if (vspPkg.includes('"exceljs"')) web.push('ExcelJS');
  if (vanishlyToml.includes('retrofit') || vanishlyToml.includes('okhttp')) web.push('REST / OkHttp');

  const tooling = [];
  if (vanishlyToml.includes('agp') || veilToml.includes('agp')) tooling.push('Gradle KTS');
  if (vanishlyToml.includes('ksp') || veilToml.includes('ksp')) tooling.push('KSP / R8');
  if (vanishlyToml.includes('firebase')) tooling.push('Firebase Auth / AI');
  if (vanishlyToml.includes('moshi')) tooling.push('Moshi');
  if (hasLang('Go')) tooling.push('gomobile / Go');
  tooling.push('GitHub Actions CI');
  if (hasLang('Shell')) tooling.push('Shell / Git');

  return [
    {
      id: 'mobile',
      label: 'MOBILE & ANDROID',
      evidence: 'Vanishly · VEIL · Studify',
      level: 5,
      items: mobile,
    },
    {
      id: 'ai',
      label: 'AI, ML & VISION',
      evidence: 'Crowd Monitor · CodeGen-AI · FoodGoalAI',
      level: 5,
      items: ai,
    },
    {
      id: 'web',
      label: 'WEB & BACKEND',
      evidence: 'VSP ERP · satyam · smitara · STRIKE',
      level: 4,
      items: web,
    },
    {
      id: 'tooling',
      label: 'BUILD & CLOUD',
      evidence: 'Vanishly · VEIL-Photos · CI',
      level: 4,
      items: tooling,
    },
  ];
}

export function computeProfileModel(reposGql, contribGql, manifests = {}) {
  const viewerRepos = reposGql.data.viewer;
  const viewerContrib = contribGql.data.viewer;
  const repos = viewerRepos.repositories.nodes;

  const nonForkRepos = repos.filter((r) => !r.isFork);
  const forkRepos = repos.filter((r) => r.isFork);
  const publicRepos = repos.filter((r) => !r.isPrivate);
  const privateRepos = repos.filter((r) => r.isPrivate);

  const totalStars = repos.reduce((s, r) => s + r.stargazerCount, 0);
  const originalCommits = nonForkRepos.reduce(
    (s, r) => s + (r.defaultBranchRef?.target?.history?.totalCount || 0),
    0
  );

  // Language distribution from owned non-fork repositories
  const langMap = new Map();
  let totalLangBytes = 0;
  for (const r of nonForkRepos) {
    for (const edge of r.languages?.edges || []) {
      const name = edge.node.name;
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

  // Multi-year contributions & streaks
  const yearKeys = Object.keys(viewerContrib)
    .filter((k) => /^y\d{4}$/.test(k))
    .sort();
  const yearlyContributions = {};
  const dayMap = new Map();
  let allTimeContributions = 0;

  for (const yk of yearKeys) {
    const year = yk.slice(1);
    const col = viewerContrib[yk];
    yearlyContributions[year] = col.contributionCalendar.totalContributions;
    allTimeContributions += col.contributionCalendar.totalContributions;
    for (const w of col.contributionCalendar.weeks) {
      for (const d of w.contributionDays) {
        dayMap.set(d.date, (dayMap.get(d.date) || 0) + d.contributionCount);
      }
    }
  }

  const days = [...dayMap.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  let activeDaysAllTime = 0;
  let bestDay = { date: '', count: 0 };
  let longestStreak = { length: 0, start: '', end: '', contributions: 0 };
  let runLen = 0;
  let runStart = '';
  let runContribs = 0;

  for (const [date, count] of days) {
    if (count > 0) {
      activeDaysAllTime += 1;
      if (count > bestDay.count) bestDay = { date, count };
      if (runLen === 0) runStart = date;
      runLen += 1;
      runContribs += count;
      if (runLen > longestStreak.length) {
        longestStreak = { length: runLen, start: runStart, end: date, contributions: runContribs };
      }
    } else {
      runLen = 0;
      runContribs = 0;
    }
  }

  // Current streak (includes today, or yesterday if today still has 0)
  const rev = [...days].reverse();
  let currentStreak = { length: 0, start: '', end: '', contributions: 0 };
  const startIdx = rev[0]?.[1] > 0 ? 0 : rev[1]?.[1] > 0 ? 1 : -1;
  if (startIdx >= 0) {
    for (let i = startIdx; i < rev.length; i++) {
      const [date, count] = rev[i];
      if (count > 0) {
        currentStreak.length += 1;
        currentStreak.contributions += count;
        currentStreak.start = date;
        if (!currentStreak.end) currentStreak.end = date;
      } else {
        break;
      }
    }
  }

  const recent = viewerContrib.recent;
  const recentWeeks = recent.contributionCalendar.weeks;
  let activeDaysPastYear = 0;
  for (const w of recentWeeks) {
    for (const d of w.contributionDays) {
      if (d.contributionCount > 0) activeDaysPastYear += 1;
    }
  }

  // Era timeline (partitioning all-time active contributions cleanly)
  const sumRange = (from, to) =>
    days
      .filter(([d]) => d >= from && d <= to)
      .reduce((s, [, c]) => s + c, 0);

  const timeline = [
    {
      period: '2023.08 - 24',
      tag: 'INIT',
      title: 'Profile & Git Setup',
      repos: 'SATYANARAYANNAYAK',
      detail: 'Account init & GitHub config',
      contribs: sumRange('2023-08-01', '2024-12-31'),
    },
    {
      period: '2025.01 - 07',
      tag: 'FOUNDATIONS',
      title: 'Web & Applied ML',
      repos: 'College Web · FoodGoalAI',
      detail: 'HTML/CSS/JS -> scikit-learn & spaCy',
      contribs: sumRange('2025-01-01', '2025-07-31'),
    },
    {
      period: '2025.10 - 12',
      tag: 'HACK & LLM',
      title: 'Hackathon & GenAI',
      repos: 'STRIKE · Studify · CodeGen-AI',
      detail: 'Pure CSS · Flutter · Ollama + OCR',
      contribs: sumRange('2025-08-01', '2025-12-31'),
    },
    {
      period: '2026.01 - 07',
      tag: 'SYSTEMS',
      title: 'ERP & Vision',
      repos: 'Team-B · VSP ERP · Crowd Monitor',
      detail: '16-table MySQL · YOLOv8 + ByteTrack',
      contribs: sumRange('2026-01-01', '2026-07-31'),
    },
    {
      period: '2026.09 - 12',
      tag: 'NATIVE',
      title: 'Portfolio & Kotlin',
      repos: 'satyam · VEIL · Vanishly',
      detail: 'Compose · Room · Go bridge CI',
      contribs: sumRange('2026-08-01', '2026-12-31'),
    },
  ];

  // Featured 4 strongest public original projects from the account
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
      url: r.url || `https://github.com/SatyamxAI/${spec.name}`,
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
      value: `@${viewerRepos.login}`,
      url: viewerRepos.url || `https://github.com/${viewerRepos.login}`,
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
      value: 'satyam-blush.vercel.app',
      url: 'https://satyam-blush.vercel.app',
    },
    {
      id: 'instagram',
      label: 'INSTAGRAM',
      value: '@sn_satyam_',
      url: 'https://www.instagram.com/sn_satyam_',
    },
    {
      id: 'email',
      label: 'EMAIL',
      value: 'dev.satyam@proton.me',
      url: 'mailto:dev.satyam@proton.me',
    },
  ];

  const stack = analyzeRepoStack(repos, manifests);

  return {
    generatedAt: new Date().toISOString(),
    user: {
      login: viewerRepos.login,
      name: viewerRepos.name,
      bio: viewerRepos.bio,
      statusMessage: viewerRepos.status?.message || '',
      url: viewerRepos.url || `https://github.com/${viewerRepos.login}`,
      createdAt: viewerRepos.createdAt,
      hireable: Boolean(viewerRepos.isHireable),
      followers: viewerRepos.followers?.totalCount ?? 0,
      following: viewerRepos.following?.totalCount ?? 0,
      starredCount: viewerRepos.starredRepositories?.totalCount ?? 0,
      gistsCount: viewerRepos.gists?.totalCount ?? 0,
    },
    stats: {
      totalRepos: repos.length,
      originalRepos: nonForkRepos.length,
      forkRepos: forkRepos.length,
      publicRepos: publicRepos.length,
      privateRepos: privateRepos.length,
      totalStars,
      originalCommits,
      forkAuthoredNote: '+5 on VEIL-Photos',
      allTimeContributions,
      pastYearContributions: recent.contributionCalendar.totalContributions,
      pastYearCommits: recent.totalCommitContributions,
      pastYearRepos: recent.totalRepositoryContributions,
      pastYearRestricted: recent.restrictedContributionsCount,
      activeDaysAllTime,
      activeDaysPastYear,
      bestDay,
      longestStreak,
      currentStreak,
      yearlyContributions,
    },
    languages: {
      scope: '14 owned non-fork repos',
      totalBytes: totalLangBytes,
      items: languages,
    },
    calendar: {
      startedAt: recent.startedAt.slice(0, 10),
      endedAt: recent.endedAt.slice(0, 10),
      totalContributions: recent.contributionCalendar.totalContributions,
      weeks: recentWeeks,
    },
    timeline,
    stack,
    featuredProjects,
    social,
  };
}

export async function fetchLiveProfileSnapshot() {
  const userPat = process.env.METRICS_TOKEN || process.env.GH_TOKEN || '';
  const token = userPat || process.env.GITHUB_TOKEN || '';
  const useViewer = Boolean(userPat) || !token;
  const currentYear = new Date().getUTCFullYear();
  const [reposRaw, contribRaw] = await Promise.all([
    githubGraphQL(buildReposQuery(useViewer), token),
    githubGraphQL(buildContribQuery(currentYear, useViewer), token),
  ]);
  const reposGql = { data: { viewer: reposRaw.data.account } };
  const contribGql = { data: { viewer: contribRaw.data.account } };

  const owner = reposGql.data.viewer.login;
  const [vanishlyToml, veilToml, busReqs, foodReqs, vspPkg, studifyPub, codegenPy] =
    await Promise.all([
      fetchRawRepoFile(owner, 'Vanishly', 'gradle/libs.versions.toml', token),
      fetchRawRepoFile(owner, 'VEIL', 'gradle/libs.versions.toml', token),
      fetchRawRepoFile(owner, 'Bus-Stop-Crowd-Monitoring-System', 'requirements.txt', token),
      fetchRawRepoFile(owner, 'FoodGoalAI', 'requirements.txt', token),
      fetchRawRepoFile(owner, 'VSP-Material-Inventory-Management-System', 'VSP/package.json', token),
      fetchRawRepoFile(owner, 'Studify', 'pubspec.yaml', token),
      fetchRawRepoFile(owner, 'CodeGen-AI', 'main.py', token),
    ]);

  return computeProfileModel(reposGql, contribGql, {
    vanishlyToml: vanishlyToml || '',
    veilToml: veilToml || '',
    busReqs: busReqs || '',
    foodReqs: foodReqs || '',
    vspPkg: vspPkg || '',
    studifyPub: studifyPub || '',
    codegenPy: codegenPy || '',
  });
}

export function loadSnapshotFile(snapshotPath) {
  return JSON.parse(fs.readFileSync(snapshotPath, 'utf8'));
}
