import { createContext, useContext, useState, ReactNode } from 'react';
import { Post } from '../types';

interface PostContextType {
  posts: Post[];
  addPost: (content: string, author: string) => void;
}

const PostContext = createContext<PostContextType | undefined>(undefined);

const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    author: 'Theresa Webb',
    timestamp: Date.now() - 300000, // 5 mins ago
  },
  {
    id: '2',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    author: 'John Doe',
    timestamp: Date.now() - 300000, // 5 mins ago
  },
  {
    id: '3',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    author: 'Jane Doe',
    timestamp: Date.now() - 300000, // 5 mins ago
  },
];

export function PostProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(() => {
    const stored = localStorage.getItem('posts');
    return stored ? JSON.parse(stored) : INITIAL_POSTS;
  });

  const addPost = (content: string, author: string) => {
    const newPost: Post = {
      id: Date.now().toString(),
      content,
      author,
      timestamp: Date.now(),
    };
    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem('posts', JSON.stringify(updatedPosts));
  };

  return (
    <PostContext.Provider value={{ posts, addPost }}>
      {children}
    </PostContext.Provider>
  );
}

export function usePosts() {
  const context = useContext(PostContext);
  if (context === undefined) {
    throw new Error('usePosts must be used within a PostProvider');
  }
  return context;
}
