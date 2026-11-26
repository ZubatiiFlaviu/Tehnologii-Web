"use strict";
// API Card
// API Name:         Open Library Search API
// Base URL:         https://openlibrary.org
// Endpoint used:    /search.json?q={query}&limit=12
// HTTP method:      GET
// Status code seen: 200
// Fields used:      docs.title, docs.author_name, docs.first_publish_year
// Relevance:        Lets the Web Technology Community discover books and learning resources.
const statusEl = document.getElementById("status");
const resultsEl = document.getElementById("results");
const searchForm = document.getElementById("searchForm");
const queryInput = document.getElementById("queryInput");
const searchBtn = document.getElementById("searchBtn");
async function getJSON(url) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);
    try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        return await response.json();
    }
    finally {
        window.clearTimeout(timer);
    }
}
function setStatus(text) {
    statusEl.textContent = text;
}
function createCard(book) {
    const card = document.createElement("article");
    card.className = "card";
    const title = document.createElement("h3");
    title.textContent = book.title;
    const author = document.createElement("p");
    author.textContent = `By: ${book.author_name?.join(", ") ?? "Unknown author"}`;
    const year = document.createElement("p");
    year.className = "year";
    year.textContent = book.first_publish_year ? `First published: ${book.first_publish_year}` : "Publication year unavailable";
    card.append(title, author, year);
    return card;
}
function render(books) {
    resultsEl.innerHTML = "";
    if (books.length === 0) {
        setStatus("No results found.");
        return;
    }
    books.forEach((book) => resultsEl.appendChild(createCard(book)));
    setStatus(`Loaded ${books.length} result(s).`);
}
function buildURL(query) {
    const baseURL = "https://openlibrary.org/search.json";
    return `${baseURL}?q=${encodeURIComponent(query)}&limit=12`;
}
async function search() {
    const query = queryInput.value.trim();
    if (!query) {
        setStatus("Please enter a search term.");
        return;
    }
    searchBtn.disabled = true;
    setStatus("Loading...");
    resultsEl.innerHTML = "";
    try {
        const data = await getJSON(buildURL(query));
        render(data.docs);
        localStorage.setItem("libraryLastQuery", query);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error";
        setStatus(`Load failed: ${message}`);
    }
    finally {
        searchBtn.disabled = false;
    }
}
searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    void search();
});
window.addEventListener("DOMContentLoaded", () => {
    const lastQuery = localStorage.getItem("libraryLastQuery");
    if (lastQuery) {
        queryInput.value = lastQuery;
    }
});
