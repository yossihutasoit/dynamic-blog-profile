// Fetch posts dinamis
document.addEventListener('DOMContentLoaded', () => {
  if (window.location.pathname === '/') {
    fetch('/api/posts')
      .then(res => res.json())
      .then(posts => {
        const list = document.getElementById('posts');
        list.innerHTML = posts.map(post => `
          <li onclick="window.location.href='/post/${post.id}'">
            <img src="${post.image}" alt="Post Image">
            <h2>${post.title}</h2>
            <p>${post.content.substring(0, 100)}...</p>
            <span class="read-more">Read More</span>
          </li>
        `).join('');
      });
  }
});

// Modal functions
function openModal(title, desc) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalDesc').textContent = desc;
  document.getElementById('serviceModal').style.display = 'block';
}

function closeModal() {
  document.getElementById('serviceModal').style.display = 'none';
}

// Close modal on outside click
window.onclick = function(event) {
  const modal = document.getElementById('serviceModal');
  if (event.target == modal) {
    modal.style.display = 'none';
  }
};