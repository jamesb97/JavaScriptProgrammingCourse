var xhr = new XMLHttpRequest();
var url = "health.json";
xhr.open("GET", url, true);
xhr.responseType = "json";
xhr.onload = function () {
  var articles = xhr.response;
  var articlesContainer = document.getElementById("articles");
  articles.forEach(function (article) {
    var articleElement = document.createElement("div");
    articleElement.innerHTML =
      "<h2>" + article.title + "</h2>" + "<p>" + article.description + "</p>";
    articlesContainer.appendChild(articleElement);
  });
};
xhr.send();
