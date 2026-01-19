import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Stack,
} from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { usePosts } from '../context/PostContext';
import AuthModal from '../components/AuthModal';
import PostEditor from '../components/PostEditor';
import PostCard from '../components/PostCard';

export default function Feed() {
  const { isAuthenticated, user, logout } = useAuth();
  const { posts } = usePosts();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup'>('signin');
  const navigate = useNavigate();

  const handleAuthClick = (path: string) => {
    navigate(path);
  };

  const handleEditorAuthRequired = () => {
    setAuthModalMode('signup');
    setShowAuthModal(true);
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar
        position="sticky"
        sx={{ bgcolor: 'white', color: 'text.primary', boxShadow: 1 }}
      >
        <Toolbar>
          <Typography variant="h5" component="h1" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Feed
          </Typography>
          <Stack direction="row" spacing={2} alignItems="center">
            {isAuthenticated ? (
              <>
                <Typography variant="body2" color="text.secondary">
                  {user?.email}
                </Typography>
                <Button
                  onClick={logout}
                  color="inherit"
                  sx={{ textTransform: 'none' }}
                >
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Button
                  onClick={() => handleAuthClick('/signin')}
                  color="inherit"
                  sx={{ textTransform: 'none' }}
                >
                  Sign In
                </Button>
                <Button
                  onClick={() => handleAuthClick('/signup')}
                  variant="contained"
                  sx={{ textTransform: 'none' }}
                >
                  Sign Up
                </Button>
              </>
            )}
          </Stack>
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm" sx={{ py: 4 }}>
        <PostEditor onAuthRequired={handleEditorAuthRequired} />
        <Stack spacing={2.5} sx={{ mt: 3 }}>
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onAuthRequired={() => {
                setAuthModalMode('signin');
                setShowAuthModal(true);
              }}
            />
          ))}
        </Stack>
      </Container>

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          defaultMode={authModalMode}
        />
      )}
    </Box>
  );
}
