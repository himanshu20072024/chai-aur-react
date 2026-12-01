

import { useParams } from 'react-router-dom'

export default function User() {
  const {userid} = useParams()
  const user = {
    name: "Himanshu Kumar",
    username: "@ideal",
    bio: "Learning React, building projects, and improving every day 🚀",
    avatar: "https://i.pravatar.cc/150?img=12",
    posts: 24,
    followers: 120,
    following: 80,
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden">

        {/* Cover */}
        <div className="h-28 bg-gradient-to-r from-orange-500 to-pink-500" />

        {/* Profile */}
        <div className="px-6 pb-6 text-center">
          <img
            src={user.avatar}
            alt="User avatar"
            className="w-24 h-24 rounded-full border-4 border-white shadow-md mx-auto -mt-12"
          />

          <h1 className="text-2xl font-bold text-gray-800 mt-3">
            {user.name}
          </h1>

          <p className="text-gray-500">{user.username}</p>

          <p className="text-gray-600 text-sm mt-4">
            {user.bio}
          </p>
          <p className="text-gray-500 text-sm">
            User ID: {userid}
          </p>

          {/* Stats */}
          <div className="flex justify-around border-y border-gray-100 py-4 mt-6">
            <div>
              <p className="font-bold text-gray-800">{user.posts}</p>
              <p className="text-sm text-gray-500">Posts</p>
            </div>

            <div>
              <p className="font-bold text-gray-800">{user.followers}</p>
              <p className="text-sm text-gray-500">Followers</p>
            </div>

            <div>
              <p className="font-bold text-gray-800">{user.following}</p>
              <p className="text-sm text-gray-500">Following</p>
            </div>
          </div>

          <button
            type="button"
            className="w-full mt-5 bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-xl transition duration-200"
          >
            View Profile
          </button>
        </div>
      </div>
    </div>
  )
}
