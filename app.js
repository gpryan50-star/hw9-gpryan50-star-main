const booksDivNode = document.getElementById("book-list");

fetch("https://cs272.cs.wisc.edu/rest/s26/hw9/books")
    .then(res => res.json())
    .then(data => {
        console.log(data); 

        data.forEach(book => appendBookComponent(book));
    })
    .catch(err => console.error("Error fetching books:", err));


function appendBookComponent(bookData) {

    const col = document.createElement("div");
    col.className = "col-12 col-sm-6 col-lg-4 col-xl-3 mb-4";

    const card = document.createElement("div");
    card.className = "card h-100 p-3";
    card.style.cursor = "pointer";

    card.addEventListener("click", () => {
        card.classList.toggle("bg-warning-subtle");
    });

    const cardBody = document.createElement("div");
    cardBody.className = "card-body";

    const title = document.createElement("h5");
    title.className = "card-title";
    title.innerText = bookData.title;

    const author = document.createElement("p");
    author.innerText = `Author: ${bookData.author}`;

    const pages = document.createElement("p");
    pages.innerText = `Pages: ${bookData.numPages}`;

    const desc = document.createElement("p");
    desc.innerText = bookData.description;

    const ratingDiv = document.createElement("div");

    const rating = bookData.rating;
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
        ratingDiv.innerHTML += `<i class="bi bi-star-fill"></i>`;
    }

    if (hasHalfStar) {
        ratingDiv.innerHTML += `<i class="bi bi-star-half"></i>`;
    }

    const remaining = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < remaining; i++) {
        ratingDiv.innerHTML += `<i class="bi bi-star"></i>`;
    }

    cardBody.appendChild(title);
    cardBody.appendChild(author);
    cardBody.appendChild(pages);
    cardBody.appendChild(desc);
    cardBody.appendChild(ratingDiv);

    card.appendChild(cardBody);
    col.appendChild(card);
    booksDivNode.appendChild(col);
}