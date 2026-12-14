interface GitHubUser {
    login: string;
    name: string;
    followers: number;
    public_repos: number;
    avatar_url: string;
    bio: string | null;
}

interface Repo {
    name: string;
    description: string | null;
    stargazers_count: number;
    language: string | null;
}

async function fetchUser(username: string): Promise<void> {
    const result = document.getElementById("result") as HTMLElement;
    result.innerHTML = "";
    const loading = document.getElementById("loading") as HTMLElement;
    loading.hidden = false;
    try {

        const res = await fetch(`https://api.github.com/users/${username}`);
        if (!res.ok) throw new Error("User not found");
        const data = await res.json() as GitHubUser;
        let userData: GitHubUser = {
            login: data.login,
            name: data.name,
            followers: data.followers,
            public_repos: data.public_repos,
            avatar_url: data.avatar_url,
            bio: data.bio,
        }
        
        const img = document.createElement("img");
        img.src = data.avatar_url;
        img.width = 150;
        
        result.appendChild(img)

        const card = document.createElement("div");
        card.className = "stat-card";
        card.innerHTML = `Login: ${data.login} <br> Bio: ${data.bio ?? "No bio"} <br> Followers: ${data.followers} <br> Public repos: ${data.public_repos}`;
        result.appendChild(card);
        const repos = await fetchRepos(username);
        repos.sort((a, b) => b.stargazers_count - a.stargazers_count);
        repos.forEach(repo => {
            const p = document.createElement("p");
            p.textContent = `${repo.name} (${repo.stargazers_count} stars)`;
            result.appendChild(p);
        });
    }
    catch (e) {
        const msg = document.createElement("p");
        msg.className = "error";
        msg.textContent = (e as Error).message;
        result.appendChild(msg);
    }
    finally {
  loading.hidden = true;
}
}

async function fetchRepos(username: string): Promise<Repo[]> {
    const res = await fetch(
        `https://api.github.com/users/${username}/repos?sort=stars&per_page=5`
    );
    if (!res.ok) throw new Error("Could not load repos");
    return await res.json() as Repo[];
}
document.getElementById("search")!.addEventListener("click", () => {
    const input = document.getElementById("username") as HTMLInputElement;
    if (input.value.trim() === "") return;
    fetchUser(input.value);
});

document.getElementById("username")!.addEventListener("keydown", (e) => {
  if (e.key === "Enter") document.getElementById("search")!.click();
});