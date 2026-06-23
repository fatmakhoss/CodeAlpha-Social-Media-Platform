import { useState, useEffect } from 'react';
import { postAPI } from '../services/api';
import { PostCard } from '../components/PostCard';
import { PenSquare, Image, AlertCircle } from 'lucide-react';

export const FeedPage = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [content, setContent] = useState('');
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [creating, setCreating] = useState(false);

  const fetchPosts = async () => {
    try {
      const res = await postAPI.getFeed();
      setPosts(res.data.data.posts);
    } catch (err) {
      setError('Failed to load feed');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    setCreating(true);
    try {
      await postAPI.create({ content, image: image || '' });
      setContent('');
      setImage('');
      fetchPosts();
    } catch (err) {
      setError('Failed to create post');
    } finally {
      setCreating(false);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Create Post */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 mb-6">
          <form onSubmit={handleCreate}>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's on your mind?"
              className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
            />
            {image && (
              <div className="relative mt-2 inline-block">
                <img src={image} alt="Preview" className="h-32 rounded-lg object-cover" />
                <button type="button" onClick={() => setImage('')} className="absolute top-1 right-1 p-1 bg-gray-900/50 text-white rounded-full hover:bg-gray-900/70">
                  ×
                </button>
              </div>
            )}
            <div className="flex items-center justify-between mt-3">
              <label className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 cursor-pointer transition-colors">
                <Image size={18} />
                <span>Add Image</span>
                <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              </label>
              <button
                type="submit"
                disabled={!content.trim() || creating}
                className="px-5 py-2 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700 transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                <PenSquare size={16} /> {creating ? 'Posting...' : 'Post'}
              </button>
            </div>
          </form>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-lg flex items-center gap-2 text-sm text-red-700">
            <AlertCircle size={16} /> {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-10 text-gray-500">Loading feed...</div>
        ) : posts.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            <p className="text-lg font-medium mb-1">Your feed is empty</p>
            <p className="text-sm">Follow some users to see their posts here</p>
          </div>
        ) : (
          <div>
            {posts.map((post) => (
              <PostCard key={post._id} post={post} onUpdate={fetchPosts} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
