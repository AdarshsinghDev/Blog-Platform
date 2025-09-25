///NOTE:: Without DATABASE CONNECTED just SHowing Frontend /////


import React, { useState } from "react";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");

  const handleAddPost = () => {
    if (newPost.trim() === "") return;
    setPosts([
      ...posts,
      {
        id: Date.now(),
        text: newPost,
        likes: 0,
        comments: [],
      },
    ]);
    setNewPost("");
  };

  const handleLike = (id) => {
    setPosts(
      posts.map((post) =>
        post.id === id ? { ...post, likes: post.likes + 1 } : post
      )
    );
  };

  const handleAddComment = (id, commentText) => {
    if (commentText.trim() === "") return;
    setPosts(
      posts.map((post) =>
        post.id === id
          ? { ...post, comments: [...post.comments, commentText] }
          : post
      )
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
      <div className="max-w-3xl mx-auto">
        {/* header// */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8 drop-shadow-md">
          🌟Share Your Blog with Us!
        </h1>

        {/* add post // */}
        <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
          <textarea
            rows={3}
            placeholder="Share your thoughts..."
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none placeholder-gray-400"
          />
          <button
            onClick={handleAddPost}
            className="mt-3 bg-blue-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-600 transition"
          >
            Post
          </button>
        </div>

        {/* posts wil here */}
        <div className="space-y-6">
          {posts.length === 0 && (
            <p className="text-gray-500 text-center">
              No posts yet. Start sharing!
            </p>
          )}

          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-slate-200 rounded-2xl shadow-md p-6 hover:shadow-xl transition"
            >
              <p className="text-gray-800 text-lg mb-4">{post.text}</p>

              {/* like button */}
              <div className="flex items-center gap-4 mb-4">
                <button
                  onClick={() => handleLike(post.id)}
                  className="flex items-center gap-1 text-blue-600 font-medium hover:bg-blue-600 hover:text-white rounded-3xl px-2"
                >
                  👍Like {post.likes}
                </button>
              </div>

              {/* comments */}
              <CommentSection
                postId={post.id}
                comments={post.comments}
                onAddComment={handleAddComment}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CommentSection({ postId, comments, onAddComment }) {
  const [comment, setComment] = useState("");

  const handleSubmit = () => {
    onAddComment(postId, comment);
    setComment("");
  };

  return (
    <div>
      <div className="flex gap-2 mb-3">
        <input
          type="text"
          placeholder="Write a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 placeholder-gray-400"
        />
        <button
          onClick={handleSubmit}
          className="bg-green-500 text-white px-4 py-2 rounded-full font-medium hover:bg-green-600 transition"
        >
          Comment
        </button>
      </div>

      {/* display comments */}
      {comments.length > 0 && (
        <>
          <h2 className="border-b-2 border-b-">Comments:</h2>
          
          &nbsp;
          <ul className="space-y-2">
            {comments.map((c, i) => (
              <li
                key={i}
                className="bg-gray-100 px-3 py-2 rounded-xl text-gray-700 flex items-center gap-2"
              >
                🗣️: {c}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}


///SIMILIar work But WITH DATABASE CONNECTED /////

// import React, { useState, useEffect } from "react";
// import axios from "axios";

// export default function App() {
//   const [posts, setPosts] = useState([]);
//   const [newPost, setNewPost] = useState("");

//   const backendURL = "http://localhost:5000/api/posts";

//   // fetch posts from backend

//   useEffect(() => {
//     fetchPosts();
//   }, []);

//   const fetchPosts = async () => {
//     try {
//       const res = await axios.get(backendURL);
//       setPosts(res.data);
//     } catch (err) {
//       console.error("Error fetching posts:", err);
//     }
//   };

//   // add a new post
//   const handleAddPost = async () => {
//     if (!newPost.trim()) return;

//     try {
//       await axios.post(backendURL, {
//         title: newPost,
//         content: newPost,
//         author: "Anonymous",
//       });
//       setNewPost("");
//       fetchPosts();
//     } catch (err) {
//       console.error("Error adding post:", err);
//     }
//   };

//   // ;ike a post
//   const handleLike = async (id) => {
//     try {
//       await axios.put(`${backendURL}/${id}/like`);
//       fetchPosts();
//     } catch (err) {
//       console.error("Error liking post:", err);
//     }
//   };

//   // add comment
//   const handleAddComment = async (id, text) => {
//     if (!text.trim()) return;
//     try {
//       await axios.post(`${backendURL}/${id}/comments`, {
//         text,
//         author: "Anonymous",
//       });
//       fetchPosts();
//     } catch (err) {
//       console.error("Error adding comment:", err);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
//       <div className="max-w-3xl mx-auto">
//         <h1 className="text-3xl font-bold text-center text-gray-800 mb-8 drop-shadow-md">
//           🌟 Share Your Blog with Us!
//         </h1>

//         {/* Add Post */}
//         <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
//           <textarea
//             rows={3}
//             placeholder="Share your thoughts..."
//             value={newPost}
//             onChange={(e) => setNewPost(e.target.value)}
//             className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none placeholder-gray-400"
//           />
//           <button
//             onClick={handleAddPost}
//             className="mt-3 bg-blue-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-600 transition"
//           >
//             Post
//           </button>
//         </div>

//         {/* Posts */}
//         <div className="space-y-6">
//           {posts.length === 0 && (
//             <p className="text-gray-500 text-center">No posts yet. Start sharing!</p>
//           )}

//           {posts.map((post) => (
//             <div
//               key={post._id}
//               className="bg-slate-200 rounded-2xl shadow-md p-6 hover:shadow-xl transition"
//             >
//               <p className="text-gray-800 text-lg mb-4">{post.content}</p>

//               <div className="flex items-center gap-4 mb-4">
//                 <button
//                   onClick={() => handleLike(post._id)}
//                   className="flex items-center gap-1 text-blue-600 font-medium hover:bg-blue-600 hover:text-white rounded-3xl px-2"
//                 >
//                   👍 Like {post.likes}
//                 </button>
//               </div>

//               <CommentSection
//                 postId={post._id}
//                 comments={post.comments.map((c) => c.text)}
//                 onAddComment={handleAddComment}
//               />
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// // Comment Section
// function CommentSection({ postId, comments, onAddComment }) {
//   const [comment, setComment] = useState("");

//   const handleSubmit = () => {
//     onAddComment(postId, comment);
//     setComment("");
//   };

//   return (
//     <div>
//       <div className="flex gap-2 mb-3">
//         <input
//           type="text"
//           placeholder="Write a comment..."
//           value={comment}
//           onChange={(e) => setComment(e.target.value)}
//           className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 placeholder-gray-400"
//         />
//         <button
//           onClick={handleSubmit}
//           className="bg-green-500 text-white px-4 py-2 rounded-full font-medium hover:bg-green-600 transition"
//         >
//           Comment
//         </button>
//       </div>

//       {comments.length > 0 ? (
//         <>
//           <h2 className="border-b-2 mb-2">Comments:</h2>
//           <ul className="space-y-2">
//             {comments.map((c, i) => (
//               <li
//                 key={i}
//                 className="bg-gray-100 px-3 py-2 rounded-xl text-gray-700 flex items-center gap-2"
//               >
//                 🗣️: {c}
//               </li>
//             ))}
//           </ul>
//         </>
//       ) : (
//         <p className="text-gray-500">No comments yet. Be the first 🚀</p>
//       )}
//     </div>
//   );
// }
