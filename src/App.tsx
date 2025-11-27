import React, { useEffect, useMemo, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";




type Category = "Công nghệ" | "Du lịch" | "Ẩm thực" | "Đời sống" | "Khác";

type Post = {
  id: number;
  title: string;
  author: string;
  thumbnail: string;
  content: string;
  category: Category;
  createdAt: string; 
};


const todayISO = () => new Date().toISOString();

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("vi-VN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

const truncate = (s: string, n = 100) =>
  s.length > n ? s.slice(0, n).trimEnd() + "..." : s;

const seedPosts = (): Post[] => [
  {
    id: 1,
    title: "Hướng dẫn TypeScript cho người mới bắt đầu",
    author: "Linh Nguyen",
    thumbnail: "https://images.unsplash.com/photo-1581091870622-3e6f0b5e8f5f?auto=format&fit=crop&w=800&q=80",

    content:
      "TypeScript là một ngôn ngữ mở rộng của JavaScript, thêm kiểu tĩnh (static typing) vào ngôn ngữ. Trong bài viết này, chúng ta sẽ tìm hiểu các khái niệm cơ bản, thiết lập môi trường, và các mẫu dùng phổ biến. Bắt đầu từ cài đặt, cấu hình tsc, cho tới cách viết interface, generics, và xử lý lỗi thời gian biên dịch. Phần cuối có ví dụ ứng dụng React + TypeScript.",
    category: "Công nghệ",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Khám phá Hội An: phố cổ và ẩm thực",
    author: "Minh Tran",
    
     thumbnail: "https://images.unsplash.com/photo-1505765054426-58c8a4c0d0f8?auto=format&fit=crop&w=800&q=80",

    content:
      "Hội An nổi tiếng với phố cổ, đèn lồng và những món ăn đường phố hấp dẫn. Hãy dạo quanh những con hẻm, thử cao lầu, mỳ Quảng và bánh mì Phượng. Bài viết này gợi ý lộ trình tham quan 2 ngày cho du khách muốn tận hưởng chậm rãi.",
    category: "Du lịch",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
  },
  {
    id: 3,
    title: "Công thức bánh mì bơ tỏi tại nhà",
    author: "Hoa Le",
    thumbnail:
      "https://images.unsplash.com/photo-1546549039-1e5b40a7f6d6?w=800&q=80auto=format&fit=crop&w=800&q=80",
    content:
      "Bánh mì bơ tỏi là món ăn đơn giản nhưng luôn được yêu thích. Với công thức này, bạn sẽ có ổ bánh mì giòn rụm, bơ tỏi thơm lừng. Dành cho buổi sáng nhanh gọn hoặc kèm món chính.",
    category: "Ẩm thực",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
  },
  {
    id: 4,
    title: "Thói quen buổi sáng giúp tăng năng suất",
    author: "Quang Pham",
    thumbnail:
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=80auto=format&fit=crop&w=800&q=80",
    content:
      "Một chuỗi thói quen buổi sáng đơn giản: dậy sớm, uống nước, viết nhật ký, tập thể dục nhẹ, và lập danh sách việc cần làm trong ngày. Những thay đổi nhỏ này giúp bạn có nền tảng tinh thần tốt hơn để hoàn thành công việc.",
    category: "Đời sống",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 20).toISOString(),
  },
  {
    id: 5,
    title: "Những công cụ thiết yếu cho developer năm 2025",
    author: "Thanh Vu",
    thumbnail:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80auto=format&fit=crop&w=800&q=80",
    content:
      "Tổng hợp các công cụ, editor, extensions và workflow giúp developer làm việc hiệu quả hơn: VSCode, Docker, GitHub Actions, và các thư viện phổ biến. Bài viết cập nhật các xu hướng mới nhất.",
    category: "Công nghệ",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
  },
];

export default function AppRouter() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}

function App() {
  const [posts, setPosts] = useState<Post[]>(() => {
    const raw = localStorage.getItem("posts_v1");
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Post[];
        return parsed;
      } catch {
        return seedPosts();
      }
    }
    return seedPosts();
  });

  useEffect(() => {
    localStorage.setItem("posts_v1", JSON.stringify(posts));
  }, [posts]);

  const addPost = (p: Omit<Post, "id" | "createdAt">) => {
    const id = posts.length ? Math.max(...posts.map((x) => x.id)) + 1 : 1;
    const newPost: Post = { ...p, id, createdAt: todayISO() };
    setPosts((s) => [newPost, ...s]);
    return newPost;
  };

  const updatePost = (id: number, data: Partial<Post>) => {
    setPosts((s) => s.map((p) => (p.id === id ? { ...p, ...data } : p)));
  };

  const deletePost = (id: number) => {
    setPosts((s) => s.filter((p) => p.id !== id));
  };

  return (
    <div>
      <GlobalStyles />
      <Navbar total={posts.length} />
      <main className="container">
        <Routes>
          <Route
            path="/"
            element={<PostList posts={posts} onDelete={deletePost} />}
          />
          <Route
            path="/posts"
            element={<PostList posts={posts} onDelete={deletePost} />}
          />
          <Route
            path="/posts/create"
            element={<PostCreate onAdd={addPost} />}
          />
          <Route
            path="/create"
            element={<PostCreate onAdd={addPost} />}
          />
          <Route
            path="/posts/:id"
            element={<PostDetail posts={posts} onDelete={deletePost} />}
          />
          <Route
            path="/posts/edit/:id"
            element={<PostEdit posts={posts} onUpdate={updatePost} />}
          />
          <Route
            path="/posts/edit"
            element={<div>Chọn bài viết để chỉnh sửa.</div>}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}


function GlobalStyles() {
  useEffect(() => {
    const css = `
      :root{ --brand:#0ea5a4; --muted:#666 }
      *{box-sizing:border-box}
      body{font-family: Inter, Roboto, Arial, sans-serif; margin:0; background:#f7faf9; color:#111}
      .container{max-width:1100px;margin:24px auto;padding:0 16px}
      .navbar{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:white;border-bottom:1px solid #eee}
      .nav-left{display:flex;align-items:center;gap:12px}
      .logo{font-weight:700;color:var(--brand);font-size:20px}
      .nav-links{display:flex;gap:12px}
      .nav-link{padding:8px 10px;border-radius:6px;color:var(--muted);text-decoration:none}
      .nav-link.active{background:var(--brand);color:white}
      .btn{background:var(--brand);color:white;padding:8px 12px;border-radius:8px;text-decoration:none;border:none;cursor:pointer}
      .grid{display:grid;grid-template-columns:repeat(3, 1fr);gap:16px}
      .card{background:white;border-radius:8px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.06)}
      .card img{width:100%;height:150px;object-fit:cover}
      .card-body{padding:12px}
      .card-title{font-size:16px;font-weight:700;margin:0 0 8px}
      .meta{font-size:12px;color:var(--muted);margin-bottom:8px}
      .card-actions{display:flex;gap:8px;margin-top:12px}
      .form{background:white;padding:16px;border-radius:8px}
      label{display:block;font-weight:600;margin:8px 0 6px}
      input[type=text], textarea, select{width:100%;padding:8px;border:1px solid #ddd;border-radius:6px}
      textarea{min-height:180px;resize:vertical}
      .row{display:flex;gap:12px}
      .row .col{flex:1}
      .muted{color:var(--muted)}
      .toolbar{display:flex;align-items:center;justify-content:space-between;margin:12px 0}
      .search{padding:8px;border-radius:8px;border:1px solid #ddd;width:280px}
      @media (max-width:900px){ .grid{grid-template-columns:repeat(2,1fr)} }
      @media (max-width:600px){ .grid{grid-template-columns:1fr} .nav-links{display:none} }
    `;
    const styleTag = document.createElement("style");
    styleTag.innerHTML = css;
    document.head.appendChild(styleTag);
    return () => {
      document.head.removeChild(styleTag);
    };
  }, []);

  return null;
}


function Navbar({ total }: { total: number }) {
  return (
    <header className="navbar">
      <div className="nav-left">
        <div className="logo">MyBlog</div>
        <nav className="nav-links">
          <NavLink to="/" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Trang chủ</NavLink>
          <NavLink to="/posts/create" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Viết bài</NavLink>
        </nav>
      </div>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <div className="muted">Tổng: {total} bài</div>
        <Link to="/posts/create" className="btn">Viết bài mới</Link>
      </div>
    </header>
  );
}

function PostList({ posts, onDelete }: { posts: Post[]; onDelete: (id: number) => void }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter((p) => p.title.toLowerCase().includes(q));
  }, [posts, query]);

  return (
    <div>
      <div className="toolbar">
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <h2>Danh sách bài viết</h2>
          <div className="muted">({filtered.length} kết quả)</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <input
            className="search"
            placeholder="Tìm theo tiêu đề..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Link to="/posts/create" className="btn">Viết bài mới</Link>
        </div>
      </div>

      <div className="grid" style={{ marginTop: 8 }}>
        {filtered.map((post) => (
          <PostCard key={post.id} post={post} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
}

function PostCard({ post, onDelete }: { post: Post; onDelete: (id: number) => void }) {
  const navigate = useNavigate();

  const handleDelete = () => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      onDelete(post.id);
      alert("Xóa thành công!");
    }
  };

  return (
    <article className="card">
      <img src={post.thumbnail} alt={post.title} />
      <div className="card-body">
        <h3 className="card-title">{post.title}</h3>
        <div className="meta">{post.author} • {formatDate(post.createdAt)} • {post.category}</div>
        <p>{truncate(post.content, 100)}</p>
        <div className="card-actions">
          <button className="btn" onClick={() => navigate(`/posts/${post.id}`)}>Đọc thêm</button>
          <button
            style={{ background: "#ef4444", padding: "8px 10px", borderRadius: 8, color: "white", border: "none", cursor: "pointer" }}
            onClick={handleDelete}
          >
            Xóa
          </button>
        </div>
      </div>
    </article>
  );
}
function PostCreate({ onAdd }: { onAdd: (p: Omit<Post, "id" | "createdAt">) => Post }) {
  const navigate = useNavigate();

  const handleSubmit = (data: Omit<Post, "id" | "createdAt">) => {
    const newPost = onAdd(data);
    alert("Đăng bài thành công!");
    navigate(`/posts/${newPost.id}`);
  };

  return (
    <div>
      <h2>Viết bài mới</h2>
      <div className="form">
        <PostForm onCancel={() => navigate('/')} onSubmit={handleSubmit} />
      </div>
    </div>
  );
}

function PostEdit({ posts, onUpdate }: { posts: Post[]; onUpdate: (id: number, data: Partial<Post>) => void }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const pid = Number(id);
  const post = posts.find((p) => p.id === pid);

  if (!post) return <div>Bài viết không tồn tại.</div>;

  const handleSubmit = (data: Omit<Post, "id" | "createdAt">) => {
    onUpdate(pid, data);
    alert("Cập nhật thành công!");
    navigate(`/posts/${pid}`);
  };

  return (
    <div>
      <h2>Chỉnh sửa bài viết</h2>
      <div className="form">
        <PostForm initial={post} onCancel={() => navigate(`/posts/${pid}`)} onSubmit={handleSubmit} />
      </div>
    </div>
  );
}

function PostForm({
  initial,
  onSubmit,
  onCancel,
}: {
  initial?: Post;
  onSubmit: (data: Omit<Post, "id" | "createdAt">) => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [author, setAuthor] = useState(initial?.author ?? "");
  const [thumbnail, setThumbnail] = useState(initial?.thumbnail ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [category, setCategory] = useState<Category>(initial?.category ?? "Khác");

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!title || title.trim().length < 10) e.title = "Tiêu đề bắt buộc, ít nhất 10 ký tự";
    if (!author || author.trim().length < 3) e.author = "Tác giả bắt buộc, ít nhất 3 ký tự";
    if (!content || content.trim().length < 50) e.content = "Nội dung bắt buộc, ít nhất 50 ký tự";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ title: title.trim(), author: author.trim(), thumbnail: thumbnail.trim() || placeholderImage(), content: content.trim(), category });
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Tiêu đề</label>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      {errors.title && <div style={{ color: "#ef4444", marginTop: 6 }}>{errors.title}</div>}

      <label>Tác giả</label>
      <input value={author} onChange={(e) => setAuthor(e.target.value)} />
      {errors.author && <div style={{ color: "#ef4444", marginTop: 6 }}>{errors.author}</div>}

      <label>URL ảnh thumbnail</label>
      <input value={thumbnail} onChange={(e) => setThumbnail(e.target.value)} placeholder="https://..." />

      <label>Thể loại</label>
      <select value={category} onChange={(e) => setCategory(e.target.value as Category)}>
        <option>Không chọn</option>
        <option value="Công nghệ">Công nghệ</option>
        <option value="Du lịch">Du lịch</option>
        <option value="Ẩm thực">Ẩm thực</option>
        <option value="Đời sống">Đời sống</option>
        <option value="Khác">Khác</option>
      </select>

      <label>Nội dung</label>
      <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={12} />
      {errors.content && <div style={{ color: "#ef4444", marginTop: 6 }}>{errors.content}</div>}

      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button type="submit" className="btn">{initial ? "Cập nhật" : "Đăng bài"}</button>
        <button type="button" onClick={onCancel} style={{ padding: "8px 12px", borderRadius: 8 }}>Hủy</button>
      </div>
    </form>
  );
}

function placeholderImage() {
  return "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=800&q=80";
}


function PostDetail({ posts, onDelete }: { posts: Post[]; onDelete: (id: number) => void }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const pid = Number(id);
  const post = posts.find((p) => p.id === pid);

  if (!post) return <div>Bài viết không tìm thấy.</div>;

  const handleDelete = () => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      onDelete(pid);
      alert("Xóa thành công!");
      navigate('/');
    }
  };

  return (
    <article>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <h2>{post.title}</h2>
        <div className="muted">{post.author} • {formatDate(post.createdAt)} • {post.category}</div>
      </div>

      <img src={post.thumbnail} alt={post.title} style={{ width: "100%", maxHeight: 420, objectFit: "cover", borderRadius: 8, marginTop: 12 }} />

      <div style={{ marginTop: 16, background: "white", padding: 12, borderRadius: 8 }}>
        <p style={{ whiteSpace: "pre-wrap" }}>{post.content}</p>
      </div>

      <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
        <button className="btn" onClick={() => navigate('/')} >Quay lại</button>
        <button className="btn" onClick={() => navigate(`/posts/edit/${pid}`)}>Chỉnh sửa</button>
        <button style={{ background: "#ef4444", padding: "8px 12px", borderRadius: 8, color: "white", border: "none", cursor: "pointer" }} onClick={handleDelete}>Xóa bài viết</button>
      </div>
    </article>
  );
}

function NotFound() {
  return (
    <div>
      <h2>404 — Không tìm thấy trang</h2>
      <p>Đường dẫn không hợp lệ. <Link to="/">Về trang chủ</Link></p>
    </div>
  );
}
