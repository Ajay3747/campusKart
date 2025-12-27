import React from 'react';
import Post from '../components/Post';
import Core from '../components/core'; // Import the new Core component

export default function Community() {
  const posts = [
    { 
      id: 1, 
      user: { name: 'Sarah Chen' }, 
      content: 'Looking for a used physics textbook for PHY-101. Anyone have one for sale?', 
      time: '2 hours ago',
      likes: 12,
      comments: 3
    },
    { 
      id: 2, 
      user: { name: 'Mike Rodriguez' }, 
      content: 'Selling my old gaming monitor, perfect for late-night study sessions! DM for details.', 
      time: '5 hours ago',
      likes: 25,
      comments: 7
    },
    { 
      id: 3, 
      user: { name: 'Jessica Lee' }, 
      content: 'Does anyone know a good place on campus to get my laptop repaired?', 
      time: '1 day ago',
      likes: 8,
      comments: 5
    },
    { 
      id: 4, 
      user: { name: 'David Kim' }, 
      content: 'Giving away a small coffee table! Just need someone to pick it up from my dorm.', 
      time: '2 days ago',
      likes: 40,
      comments: 10
    }
  ];

  return (
    <div className="min-h-screen bg-gray-950 p-8">
      <div className="max-w-3xl mx-auto">
        
        {/* Render the Core animation component */}
        <Core />
        
        {/* The rest of the Community component code */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-white tracking-wide leading-tight mb-4">
            Campus Community Board
          </h1>
          <p className="text-lg text-gray-400 font-light max-w-2xl mx-auto">
            Connect with your peers. Post requests, share tips, and build a stronger community.
          </p>
        </div>
        
        {/* Post Creation Section */}
        <div className="bg-gray-900 rounded-xl p-6 mb-8 shadow-xl">
          <textarea
            className="w-full bg-gray-800 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-300"
            rows="4"
            placeholder="What's on your mind? Post a request or a message here..."
          ></textarea>
          <div className="flex justify-end mt-4">
            <button className="bg-yellow-400 text-black font-bold py-2 px-6 rounded-full text-sm hover:bg-yellow-500 transition-colors duration-300">
              Post to Community
            </button>
          </div>
        </div>

        {/* Community Feed */}
        <div className="space-y-6">
          {posts.map(post => (
            <Post key={post.id} {...post} />
          ))}
        </div>
      </div>
    </div>
  );
}