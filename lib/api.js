const API_BASE = 'https://dummyjson.com/posts';
const REVALIDATE_SECONDS = 3600;

async function fetchFromApi(url) {
  const response = await fetch(url, {
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json();
}

export async function getPosts({ limit = 10, skip = 0 } = {}) {
  const data = await fetchFromApi(`${API_BASE}?limit=${limit}&skip=${skip}`);
  return {
    posts: data.posts,
    total: data.total,
    skip: data.skip,
    limit: data.limit,
  };
}

export async function searchPosts(query, { limit = 10, skip = 0 } = {}) {
  if (!query?.trim()) {
    return getPosts({ limit, skip });
  }

  const data = await fetchFromApi(
    `${API_BASE}/search?q=${encodeURIComponent(query.trim())}&limit=${limit}&skip=${skip}`
  );

  return {
    posts: data.posts,
    total: data.total,
    skip: data.skip,
    limit: data.limit,
  };
}

export async function getPost(id) {
  try {
    const post = await fetchFromApi(`${API_BASE}/${id}`);
    return post?.title ? post : null;
  } catch {
    return null;
  }
}

export async function getAllPostIds() {
  const data = await fetchFromApi(`${API_BASE}?limit=0`);
  return data.total;
}
