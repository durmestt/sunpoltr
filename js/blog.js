fetch('assets/data/blog.json')
  .then(res => res.json())
  .then(posts => {
    const container = document.getElementById('blog-list');
    posts.forEach(b => {
      container.innerHTML += `
        <div class="blog-card">
          <img src="${b.image}" alt="${b.title}">
          <h3>${b.title}</h3>
          <p>${b.excerpt}</p>
          <a href="${b.url}">Devamını Oku</a>
        </div>
      `;
    });
  });