import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { userAPI } from '../services/api';
import { UserPlus, UserMinus, Search, AlertCircle } from 'lucide-react';
import type { User } from '../types';

export const UsersPage = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [followingIds, setFollowingIds] = useState<string[]>([]);

  const fetchUsers = async () => {
    try {
      const res = await userAPI.getAll();
      setUsers(res.data.data.users);
    } catch (err) {
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    if (currentUser?.following) {
      const ids = (currentUser.following as any[]).map((f) =>
        typeof f === 'string' ? f : f._id
      );
      setFollowingIds(ids);
    }
  }, [currentUser]);

  const handleFollow = async (id: string) => {
    try {
      if (followingIds.includes(id)) {
        await userAPI.unfollow(id);
        setFollowingIds(followingIds.filter((fid) => fid !== id));
      } else {
        await userAPI.follow(id);
        setFollowingIds([...followingIds, id]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filteredUsers = users.filter((u) =>
    u.username.toLowerCase().includes(search.toLowerCase()) ||
    u.bio.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 mb-6">
          <h1 className="text-xl font-bold text-gray-900 mb-3">Discover Developers</h1>
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by username or bio..."
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-lg flex items-center gap-2 text-sm text-red-700">
            <AlertCircle size={16} /> {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-10 text-gray-500">Loading users...</div>
        ) : filteredUsers.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            <p className="text-lg font-medium">No users found</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredUsers.map((u) => {
              const isFollowing = followingIds.includes(u._id);
              return (
                <div key={u._id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex items-center justify-between">
                  <Link to={`/profile/${u._id}`} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-semibold text-lg">
                      {u.username.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{u.username}</p>
                      <p className="text-sm text-gray-500 line-clamp-1">{u.bio || 'No bio yet'}</p>
                    </div>
                  </Link>
                  <button
                    onClick={() => handleFollow(u._id)}
                    className={`px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-1.5 transition-colors ${
                      isFollowing
                        ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {isFollowing ? (
                      <>
                        <UserMinus size={16} /> Unfollow
                      </>
                    ) : (
                      <>
                        <UserPlus size={16} /> Follow
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
