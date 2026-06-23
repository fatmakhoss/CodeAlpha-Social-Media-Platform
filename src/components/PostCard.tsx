import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { postAPI } from '../services/api';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Trash2, Edit2, Send, X } from 'lucide-react';
import type { Post } from '../types';

interface PostCardProps {
  post: Post;
  onUpdate: () => void;
}

export const PostCard = ({ post, onUpdate }: PostCardProps) => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(post.content);
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);
  const [isLiked, setIsLiked] = useState(
    Array.isArray(post.likes) && post.likes.some((l: any) =>
      typeof l === 'string' ? l === user?._id : l._id === user?._id
    )
  );
  const [likeCount, setLikeCount] = useState(
    Array.isArray(post.likes) ? post.likes.length : 0
  );

  const handleLike = async () => {
    try {
      await postAPI.like(post._id);
      setIsLiked(!isLiked);
      setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this post?')) return;
    try {
      await postAPI.delete(post._id);
      onUpdate();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = async () => {
    try {
      await postAPI.update(post._id, { content: editContent, image: post.image });
      setIsEditing(false);
      onUpdate();
    } catch (err) {
      console.error(err);
    }
  };

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    try {
      await postAPI.comment(post._id, commentText);
      setCommentText('');
      onUpdate();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!confirm('Delete this comment?')) return;
    try {
      await postAPI.deleteComment(post._id, commentId);
      onUpdate();
    } catch (err) {
      console.error(err);
    }
  };

  const isOwner = user?._id === (typeof post.user === 'string' ? post.user : post.user._id);

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-4">
      <div className="p-4 flex items-center justify-between">
        <Link to={`/profile/${typeof post.user === 'string' ? post.user : post.user._id}`} className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-semibold text-sm">
            {(typeof post.user === 'string' ? '?' : post.user.username.charAt(0).toUpperCase())}
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm">{typeof post.user === 'string' ? 'User' : post.user.username}</p>
            <p className="text-xs text-gray-500">{new Date(post.createdAt).toLocaleDateString()}</p>
          </div>
        </Link>
        {isOwner && (
          <div className="flex items-center gap-2">
            <button onClick={() => setIsEditing(!isEditing)} className="p-1.5 text-gray-400 hover:text-blue-600 transition-colors">
              <Edit2 size={16} />
            </button>
            <button onClick={handleDelete} className="p-1.5 text-gray-400 hover:text-red-600 transition-colors">
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </div>

      {isEditing ? (
        <div className="px-4 pb-4">
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
          />
          <div className="flex items-center gap-2 mt-2">
            <button onClick={handleEdit} className="px-4 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">Save</button>
            <button onClick={() => { setIsEditing(false); setEditContent(post.content); }} className="px-4 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200 transition-colors">Cancel</button>
          </div>
        </div>
      ) : (
        <div className="px-4 pb-3">
          <p className="text-gray-800 whitespace-pre-wrap">{post.content}</p>
        </div>
      )}

      {post.image && (
        <div className="px-4 pb-3">
          <img src={post.image} alt="Post" className="w-full rounded-lg max-h-96 object-cover" />
        </div>
      )}

      <div className="px-4 pb-3 flex items-center gap-6">
        <button onClick={handleLike} className={`flex items-center gap-1.5 transition-colors ${isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}>
          <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} />
          <span className="text-sm font-medium">{likeCount}</span>
        </button>
        <button onClick={() => setShowComments(!showComments)} className="flex items-center gap-1.5 text-gray-500 hover:text-blue-600 transition-colors">
          <MessageCircle size={18} />
          <span className="text-sm font-medium">{post.comments.length}</span>
        </button>
      </div>

      {showComments && (
        <div className="px-4 pb-4 border-t border-gray-100 pt-3">
          {post.comments.length > 0 && (
            <div className="space-y-3 mb-3">
              {post.comments.map((comment) => {
                const commentUser = typeof comment.user === 'string' ? null : comment.user;
                const canDelete = commentUser?._id === user?._id || isOwner;
                return (
                  <div key={comment._id} className="flex items-start gap-2">
                    <div className="w-7 h-7 rounded-full bg-gray-300 flex items-center justify-center text-xs text-white font-semibold flex-shrink-0">
                      {commentUser ? commentUser.username.charAt(0).toUpperCase() : '?'}
                    </div>
                    <div className="flex-1 bg-gray-50 rounded-lg p-2">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-gray-800">{commentUser ? commentUser.username : 'User'}</p>
                        {canDelete && (
                          <button onClick={() => handleDeleteComment(comment._id)} className="text-gray-400 hover:text-red-500">
                            <X size={12} />
                          </button>
                        )}
                      </div>
                      <p className="text-sm text-gray-700 mt-0.5">{comment.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          <form onSubmit={handleComment} className="flex items-center gap-2">
            <input
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button type="submit" className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
