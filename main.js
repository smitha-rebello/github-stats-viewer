"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
async function fetchUser(username) {
    try {
        const res = await fetch(`https://api.github.com/users/${username}`);
        if (!res.ok)
            throw new Error("User not found");
        const data = await res.json();
        let userData = {
            login: data.login,
            name: data.name,
            followers: data.followers,
            public_repos: data.public_repos,
            avatar_url: data.avatar_url,
            bio: data.bio,
        };
        const result = document.getElementById("result");
        const img = document.createElement("img");
        img.src = data.avatar_url;
        img.width = 150;
        result.appendChild(img);
        const card = document.createElement("div");
        card.className = "stat-card";
        card.innerHTML = `Login: ${data.login} <br> Bio: ${data.bio ?? "No bio"} <br> Followers: ${data.followers} <br> Public repos: ${data.public_repos}`;
        result.appendChild(card);
    }
    catch (e) {
        console.log("Error:", e.message);
    }
}
fetchUser("octocat");
