const express = require('express');
const bodyParser = require('body-parser');
const expressLayouts = require('express-ejs-layouts');
const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(expressLayouts);
app.set('view engine', 'ejs');

// In-memory data (ganti dengan database untuk produksi)
let blogPosts = [
  { id: 1, title: 'Post Pertama', content: 'Ini adalah konten blog pertama. Teknologi web berkembang pesat, dan Node.js memungkinkan pembuatan aplikasi dinamis dengan cepat.', image: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=400&h=250&fit=crop' },
  { id: 2, title: 'Post Kedua', content: 'Ini adalah konten blog kedua. Perusahaan teknologi seperti ini fokus pada inovasi dan pelayanan pelanggan.', image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=250&fit=crop' }
];

const companyProfile = {
  name: 'TechNova Solutions',
  tagline: 'Innovating the Future of Technology',
  description: 'Kami adalah perusahaan teknologi terdepan, menyediakan solusi web dan IT inovatif untuk bisnis modern. Dengan tim ahli berpengalaman, kami membantu Anda membangun aplikasi yang scalable, aman, dan user-friendly.',
  services: [
    { name: 'Pengembangan Web', desc: 'Buat website responsif dan dinamis dengan teknologi terbaru seperti Node.js dan React.', icon: '🌐' },
    { name: 'Konsultasi IT', desc: 'Bantuan ahli untuk optimasi sistem, keamanan data, dan strategi digital.', icon: '💡' },
    { name: 'Desain UI/UX', desc: 'Desain antarmuka yang intuitif dan menarik untuk pengalaman pengguna terbaik.', icon: '🎨' }
  ],
  logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=200&fit=crop',
  heroImage: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1200&h=400&fit=crop',
  stats: { projects: 500, clients: 200, years: 10 },
  testimonial: { text: '"TechNova Solutions membantu kami meningkatkan efisiensi bisnis dengan solusi web yang luar biasa." - John Doe, CEO StartupXYZ' }
};

let comments = {}; // In-memory untuk komentar per post

// Routes (Frontend)
app.get('/', (req, res) => {
  res.render('index', { posts: blogPosts, title: 'Blog Posts' });
});

app.get('/post/:id', (req, res) => {
  const post = blogPosts.find(p => p.id == req.params.id);
  if (!post) return res.status(404).send('Post not found');
  const postComments = comments[req.params.id] || [];
  res.render('post', { post, comments: postComments, title: post.title });
});

app.post('/post/:id/comment', (req, res) => {
  const id = req.params.id;
  if (!comments[id]) comments[id] = [];
  comments[id].push({ name: req.body.name, comment: req.body.comment });
  res.redirect(`/post/${id}`);
});

app.get('/profile', (req, res) => {
  res.render('profile', { profile: companyProfile, title: 'Company Profile' });
});

// API Endpoints
app.get('/api/posts', (req, res) => {
  res.json(blogPosts);
});

app.post('/api/posts', (req, res) => {
  const newPost = {
    id: blogPosts.length + 1,
    title: req.body.title,
    content: req.body.content,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop' // Gambar default baru
  };
  blogPosts.push(newPost);
  res.redirect('/');
});

app.get('/api/profile', (req, res) => {
  res.json(companyProfile);
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});