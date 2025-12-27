import React from 'react';
import { UserCircle2, MessageSquare, Heart } from 'lucide-react';

export default function Post({ user, content, time, likes, comments }) {
  return (
    <div className="bg-gray-900 rounded-xl shadow-lg p-6 mb-6 transform hover:scale-[1.01] transition-transform duration-300 ease-in-out">
      {/* Post Header */}
      <div className="flex items-center mb-4">
        <UserCircle2 size={48} className="text-yellow-400 mr-4" />
        <div>
          <h4 className="text-white font-semibold text-lg">{user.name}</h4>
          <span className="text-gray-500 text-sm">{time}</span>
        </div>
      </div>
      
      {/* Post Content */}
      <div className="text-gray-300 text-base leading-relaxed mb-4">
        <p>{content}</p>
      </div>
      
      {/* Post Actions */}
      <div className="flex items-center text-gray-400">
        <div className="flex items-center mr-6 hover:text-yellow-400 transition-colors cursor-pointer">
          <Heart size={20} className="mr-2" />
          <span className="font-medium">{likes} Likes</span>
        </div>
        <div className="flex items-center hover:text-yellow-400 transition-colors cursor-pointer">
          <MessageSquare size={20} className="mr-2" />
          <span className="font-medium">{comments} Comments</span>
        </div>
      </div>
    </div>
  );
}