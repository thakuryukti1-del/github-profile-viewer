document.addEventListener("DOMContentLoaded", () => {

  function getUserInfo(username) {
    return fetch(`https://api.github.com/users/${username}`)
      .then((res) => {
        if (!res.ok) throw new Error("User not found");
        return res.json();
      });
  }
  function showLoading() {
  const container = document.getElementById("user-result");
  container.classList.remove("hidden");

  document.getElementById("name").innerText = "Searching...";
  document.getElementById("username").innerText = "";
  document.getElementById("bio").innerText = "";
}

  function getRepos(username) {
    return fetch(
      `https://api.github.com/users/${username}/repos?sort=updated`
    ).then((res) => {
      if (!res.ok) throw new Error("Repo fetch failed");
      return res.json();
    });
  }

  function renderUser(user) {
    const container = document.getElementById("user-result");
    container.classList.remove("hidden");

    document.getElementById("avatar").src = user.avatar_url;
    document.getElementById("name").innerText = user.name || "No name";
    document.getElementById("username").innerText = `@${user.login}`;
    document.getElementById("bio").innerText = user.bio || "No bio available";
    document.getElementById("repos").innerText = user.public_repos;
    document.getElementById("followers").innerText = user.followers;
    document.getElementById("following").innerText = user.following;

    // remove loading animation
    document.querySelectorAll(".animate-pulse").forEach(el => {
      el.classList.remove("animate-pulse");
    });
  }

  const btn = document.querySelector(".search");
  const usernameinp = document.querySelector(".usernameinp");

  btn.addEventListener("click", (e) => {
    e.preventDefault();

    const username = usernameinp.value.trim();
    if (!username) {
      alert("Enter username");
      return;
    }
      showLoading();

    getUserInfo(username)
      .then((data) => {
        renderUser(data);
      })
      .catch((err) => {
        alert(err.message);
      });

    // optional: repos available in console
    getRepos(username).then((repos) => {
      console.log("REPOS:", repos);
    });
  });

});
