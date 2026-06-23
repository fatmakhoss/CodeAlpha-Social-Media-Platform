import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { userAPI, postAPI } from '../services/api';
import { PostCard } from '../components/PostCard';
import { UserPlus, UserMinus, PenSquare, Save, X, Users, FileText, AlertCircle } from 'lucide-react';
import type { User, Post } from '../types';

export const ProfilePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user: currentUser, setUser } = useAuth();
  const [profile, setProfile] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isFollowing, setIsFollowing] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editBio, setEditBio] = useState('');
  const [activeTab, setActiveTab] = useState<'posts' | 'followers' | 'following'>('posts');
  const [tabData, setTabData] = useState<User[]>([]);

  const isOwnProfile = currentUser?._id === id;

  const fetchProfile = async () => {
    if (!id) return;
    try {
      const [profileRes, postsRes] = await Promise.all([
        userAPI.getProfile(id),
        postAPI.getUserPosts(id)
      ]);
      setProfile(profileRes.data.data.user);
      setPosts(postsRes.data.data.posts);
      setEditBio(profileRes.data.data.user.bio || '');
      if (currentUser) {
        const following = (currentUser.following as any[]).map((f) =>
          typeof f === 'string' ? f : f._id
        );
        setIsFollowing(following.includes(id));
      }
    } catch (err) {
      setError('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [id]);

  const handleFollow = async () => {
    if (!id) return;
    try {
      if (isFollowing) {
        await userAPI.unfollow(id);
        setIsFollowing(false);
      } else {
        await userAPI.follow(id);
        setIsFollowing(true);
      }
      fetchProfile();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveProfile = async () => {
    try {
      await userAPI.updateProfile({ bio: editBio });
      setIsEditing(false);
      if (profile) {
        setProfile({ ...profile, bio: editBio });
      }
      if (currentUser) {
        setUser({ ...currentUser, bio: editBio });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const loadTabData = async () => {
    if (!id || !profile) return;
    try {
      if (activeTab === 'followers') {
        const res = await userAPI.getFollowers(id);
        setTabData(res.data.data.followers);
      } else if (activeTab === 'following') {
        const res = await userAPI.getFollowing(id);
        setTabData(res.data.data.following);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (activeTab !== 'posts') {
      loadTabData();
    }
  }, [activeTab, id]);

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle size={48} className="text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center text-gray-500">Loading profile...</div>;
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle size={48} className="text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600">User not found</p>
        </div>
      </div>
    );
  }

  const followersCount = Array.isArray(profile.followers) ? profile.followers.length : 0;
  const followingCount = Array.isArray(profile.following) ? profile.following.length : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Profile Header */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-4">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold text-3xl flex-shrink-0">
              {profile.username.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h1 className="text-2xl font-bold text-gray-900">{profile.username}</h1>
                {isOwnProfile ? (
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="p-2 text-gray-400 hover:text-blue-600 transition-colors rounded-full hover:bg-blue-50"
                  >
                    <PenSquare size={18} />
                  </button>
                ) : (
                  <button
                    onClick={handleFollow}
                    className={`px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-1.5 transition-colors ${
                      isFollowing
                        ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {isFollowing ? (
                      <><UserMinus size={16} /> Unfollow</>
                    ) : (
                      <><UserPlus size={16} /> Follow</>
                    )}
                  </button>
                )}
              </div>
              <p className="text-gray-500 text-sm">{profile.email}</p>
            </div>
          </div>

          {/* Bio */}
          <div className="mt-4">
            {isEditing ? (
              <div className="space-y-2">
                <textarea
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  placeholder="Tell us about yourself..."
                  className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                />
                <div className="flex items-center gap-2">
                  <button onClick={handleSaveProfile} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-1.5">
                    <Save size={16} /> Save
                  </button>
                  <button onClick={() => { setIsEditing(false); setEditBio(profile.bio || ''); }} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors flex items-center gap-1.5">
                    <X size={16} /> Cancel
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-gray-700">{profile.bio || 'No bio yet'}</p>
            )}
          </div>

          {/* Stats */}
          <div className="flex items-center gap-6 mt-5 pt-4 border-t border-gray-100">
            <div className="text-center">
              <div className="font-bold text-gray-900">{posts.length}</div>
              <div className="text-xs text-gray-500">Posts</div>
            </div>
            <button onClick={() => setActiveTab('followers')} className="text-center hover:bg-gray-50 px-3 py-1 rounded-lg transition-colors">
              <div className="font-bold text-gray-900">{followersCount}</div>
              <div className="text-xs text-gray-500">Followers</div>
            </button>
            <button onClick={() => setActiveTab('following')} className="text-center hover:bg-gray-50 px-3 py-1 rounded-lg transition-colors">
              <div className="font-bold text-gray-900">{followingCount}</div>
              <div className="text-xs text-gray-500">Following</div>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 mb-4 bg-white rounded-lg border border-gray-200 p-1">
          {[
            { id: 'posts' as const, label: 'Posts', icon: FileText },
            { id: 'followers' as const, label: 'Followers', icon: Users },
            { id: 'following' as const, label: 'Following', icon: Users },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <tab.icon size={16} /> {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'posts' && (
          <div>
            {posts.length === 0 ? (
              <div className="text-center py-10 text-gray-500 bg-white rounded-xl border border-gray-200">
                <p className="text-lg font-medium mb-1">No posts yet</p>
                <p className="text-sm">{isOwnProfile ? 'Create your first post!' : 'This user has no posts.'}</p>
              </div>
            ) : (
              posts.map((post) => (
                <PostCard key={post._id} post={post} onUpdate={fetchProfile} />
              ))
            )}
          </div>
        )}

        {activeTab === 'followers' && (
          <div className="space-y-3">
            {tabData.length === 0 ? (
              <div className="text-center py-10 text-gray-500 bg-white rounded-xl border border-gray-200">
                <p className="text-lg font-medium">No followers yet</p>
              </div>
            ) : (
              tabData.map((u) => (
                <div
                  key={u._id}
                  onClick={() => navigate(`/profile/${u._id}`)}
                  className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex items-center gap-3 cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-semibold text-sm">
                    {u.username.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{u.username}</p>
                    <p className="text-sm text-gray-500">{u.bio || 'No bio'}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'following' && (
          <div className="space-y-3">
            {tabData.length === 0 ? (
              <div className="text-center py-10 text-gray-500 bg-white rounded-xl border border-gray-200">
                <p className="text-lg font-medium">Not following anyone yet</p>
              </div>
            ) : (
              tabData.map((u) => (
                <div
                  key={u._id}
                  onClick={() => navigate(`/profile/${u._id}`)}
                  className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex items-center gap-3 cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-semibold text-sm">
                    {u.username.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{u.username}</p>
                    <p className="text-sm text-gray-500">{u.bio || 'No bio'}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};
