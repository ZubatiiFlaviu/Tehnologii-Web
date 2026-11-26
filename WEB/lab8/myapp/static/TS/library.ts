// API Card
// API Name:         Open Library Search API
// Base URL:         https://openlibrary.org
// Endpoint used:    /search.json?q={query}&limit=12
// HTTP method:      GET
// Status code seen: 200
// Fields used:      docs.title, docs.author_name, docs.first_publish_year
// Relevance:        Lets the Web Technology Community discover books and learning resources.

interface Book {
    title: string;
    author_name?: string[];
    first_publish_year?: number;
}

interface OpenLibraryResponse {
    docs: Book[];
}

const statusEl = document.getElementById("status") as HTMLParagraphElement;
const resultsEl = document.getElementById("results") as HTMLDivElement;
const searchForm = document.getElementById("searchForm") as HTMLFormElement;
const queryInput = document.getElementById("queryInput") as HTMLInputElement;
const searchBtn = document.getElementById("searchBtn") as HTMLButtonElement;

async function getJSON<T>(url: string): Promise<T> {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);

    try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        return await response.json() as T;
    } finally {
        window.clearTimeout(timer);
    }
}

function setStatus(text: string): void {
    statusEl.textContent = text;
}

function createCard(book: Book): HTMLElement {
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

function render(books: Book[]): void {
    resultsEl.innerHTML = "";
    if (books.length === 0) {
        setStatus("No results found.");
        return;
    }

    books.forEach((book) => resultsEl.appendChild(createCard(book)));
    setStatus(`Loaded ${books.length} result(s).`);
}

function buildURL(query: string): string {
    const baseURL = "https://openlibrary.org/search.json";
    return `${baseURL}?q=${encodeURIComponent(query)}&limit=12`;
}

async function search(): Promise<void> {
    const query = queryInput.value.trim();
    if (!query) {
        setStatus("Please enter a search term.");
        return;
    }

    searchBtn.disabled = true;
    setStatus("Loading...");
    resultsEl.innerHTML = "";

    try {
        const data = await getJSON<OpenLibraryResponse>(buildURL(query));
        render(data.docs);
        localStorage.setItem("libraryLastQuery", query);
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Unknown error";
        setStatus(`Load failed: ${message}`);
    } finally {
        searchBtn.disabled = false;
    }
}

searchForm.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();
    void search();
});

window.addEventListener("DOMContentLoaded", () => {
    const lastQuery = localStorage.getItem("libraryLastQuery");
    if (lastQuery) {
        queryInput.value = lastQuery;
    }
});
