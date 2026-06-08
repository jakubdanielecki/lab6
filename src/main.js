import './style.css';
import dayjs from 'dayjs';
const SUPABASE_URL = 'https://gsfqktrbdlldpbzuoheq.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdzZnFrdHJiZGxsZHBienVvaGVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5MjAwMDQsImV4cCI6MjA5NjQ5NjAwNH0.KGzi-wDRpk0HGEh65jezSwM0Me6gP90YyZSlhC4YCqk';

const articlesContainer = document.getElementById('articles-container');
const addArticleForm = document.getElementById('new-article');

const renderArticles = async () => {
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/article?select=*`, {
      headers: {
        apiKey: SUPABASE_KEY,
      },
    });

    const articles = await response.json();
    articlesContainer.innerHTML = ''; 

    if (articles.length === 0) {
      articlesContainer.innerHTML = '<p class="text-gray-500">Brak artykułów w bazie.</p>';
      return;
    }

    articles.forEach(article => {
      const formattedDate = new Date(article.created_at).toLocaleString('pl-PL');

      const articleCard = document.createElement('div');
      articleCard.className = 'bg-rose-100 p-6 rounded-lg shadow-[0px_0px_15px_rgba(244,63,94,0.5)] w-full border border-gray-200 hover:shadow-[0px_0px_30px_rgba(244,63,94,0.5)]';
      articleCard.innerHTML = `
        <h3 class="text-2xl font-bold text-gray-800">${article.title}</h3>
        <h4 class="text-lg text-gray-700 italic mb-2">${article.subtitle || ''}</h4>
        <div class="text-sm text-gray-500 mb-4">
          Nadesłał ${article.author} | ${formattedDate}
        </div>
        <p class="text-gray-700 whitespace-pre-wrap">${article.content}</p>
      `;
      
      articlesContainer.appendChild(articleCard);
    });

  } catch (error) {
    console.error('Fetch error:', error);
    articlesContainer.innerHTML = `<p class="text-red-500">Nie udało się załadować danych.</p>`;
  }
};


addArticleForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const articleData = {
    title: document.getElementById('title').value,
    subtitle: document.getElementById('subtitle').value,
    author: document.getElementById('author').value,
    content: document.getElementById('content').value
  };

  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/article`, {
      method: 'POST',
      headers: {
        apiKey: SUPABASE_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(articleData),
    });

    if (response.status !== 201) {
      throw new Error(`Status: ${response.status}`);
    }

    addArticleForm.reset(); 
    renderArticles();

  } catch (error) {
    console.error('Fetch error:', error);
  }
});
renderArticles();