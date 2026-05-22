import React, { useState } from 'react';

const initialPosts = [
  { id: 1, author: '홍길동', content: '이번 학기 시험 준비 어떻게 하나요?' },
  { id: 2, author: '이영희', content: '커뮤니티 게시판 기능 테스트입니다.' },
];

const Community = () => {
  const [posts, setPosts] = useState(initialPosts);
  const [newPost, setNewPost] = useState('');

  const addPost = () => {
    if (!newPost.trim()) return;
    const post = { id: posts.length + 1, author: '익명', content: newPost };
    setPosts([post, ...posts]);
    setNewPost('');
  };

  return (
    <section className="space-y-6 py-12">
      <h3 className="font-serif font-bold text-2xl text-[#0D337F] tracking-wide">커뮤니티</h3>
      <p className="text-gray-600">간단한 게시판 프로토타입입니다.</p>

      <div className="mt-6">
        <textarea
          rows={3}
          className="w-full border border-gray-300 rounded p-2"
          placeholder="새 글을 작성하세요"
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
        />
        <button
          onClick={addPost}
          className="mt-2 px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-800 transition-colors"
        >
          글 등록
        </button>
      </div>

      <ul className="mt-6 space-y-4">
        {posts.map(post => (
          <li key={post.id} className="border p-3 rounded">
            <p className="font-semibold">{post.author}</p>
            <p>{post.content}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Community;
