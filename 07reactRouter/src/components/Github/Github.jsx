
import { useState, useEffect } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData();
//   const [data, setData] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState('')

//   useEffect(() => {
//     fetch('https://api.github.com/users/himanshu20072024')
//       .then(async (response) => {
//         const result = await response.json()

//         if (!response.ok) {
//           throw new Error(result.message || 'Failed to fetch GitHub profile')
//         }

//         setData(result)
//       })
//       .catch((error) => {
//         setError(error.message)
//       })
//       .finally(() => {
//         setLoading(false)
//       })
//   }, [])

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-950 flex items-center justify-center">
//         <p className="text-white text-lg animate-pulse">
//           Loading GitHub profile...
//         </p>
//       </div>
//     )
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
//         <div className="rounded-2xl border border-red-900 bg-gray-900 p-6 text-center">
//           <h2 className="text-xl font-bold text-white">
//             Unable to load profile
//           </h2>
//           <p className="mt-3 text-sm text-red-400">{error}</p>
//           <button
//             onClick={() => window.location.reload()}
//             className="mt-5 rounded-xl bg-green-600 px-5 py-2 text-white hover:bg-green-500"
//           >
//             Try Again
//           </button>
//         </div>
//       </div>
//     )
//   }

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-2xl">

        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gray-800">
            <img
              src={data.avatar_url}
              alt={`${data.login}'s GitHub avatar`}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="min-w-0">
            <h2 className="text-xl font-bold text-white break-words">
              {data.name || data.login}
            </h2>
            <p className="mt-1 text-sm text-gray-400">
              @{data.login}
            </p>
            <p className="mt-1 text-sm text-gray-400">
              {data.bio || 'Your developer community'}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="my-6 grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-gray-800 bg-gray-950 p-4">
            <p className="text-sm text-gray-400">Followers</p>
            <h3 className="mt-2 text-3xl font-bold text-white">
              {data.followers}
            </h3>
          </div>

          <div className="rounded-xl border border-gray-800 bg-gray-950 p-4">
            <p className="text-sm text-gray-400">Repositories</p>
            <h3 className="mt-2 text-3xl font-bold text-white">
              {data.public_repos}
            </h3>
          </div>

          <div className="rounded-xl border border-gray-800 bg-gray-950 p-4">
            <p className="text-sm text-gray-400">Following</p>
            <h3 className="mt-2 text-3xl font-bold text-white">
              {data.following}
            </h3>
          </div>

          <div className="rounded-xl border border-gray-800 bg-gray-950 p-4">
            <p className="text-sm text-gray-400">Public Gists</p>
            <h3 className="mt-2 text-3xl font-bold text-white">
              {data.public_gists}
            </h3>
          </div>
        </div>

        {/* Button */}
        <a
          href={data.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 font-semibold text-white transition duration-200 hover:bg-green-500 active:scale-95"
        >
          View GitHub Profile
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  )
}

export default Github

export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/himanshu20072024')
    return await response.json();
}
