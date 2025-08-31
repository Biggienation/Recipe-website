fetch('data/recipes.json')
  .then(response => response.json())
  .then(data => {
    const container = document.getElementById('recipes-container');

    data.forEach(recipe => {
      const article = document.createElement('article');
      article.id = recipe.id;

      article.innerHTML = `
        <a href="${recipe.url}" class="list-btn">
        <h3>${recipe.title}</h3>
        </a>
      `;

      container.appendChild(article);
    });
  })
  .catch(error => console.error('Error fetching recipes:', error));
