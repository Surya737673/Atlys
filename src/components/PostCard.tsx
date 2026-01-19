import {
  Paper,
  Typography,
  IconButton,
  Stack,
  Avatar,
  Box,
} from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import CommentOutlinedIcon from '@mui/icons-material/CommentOutlined';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import { Post } from '../types';
import { useAuth } from '../context/AuthContext';

interface PostCardProps {
  post: Post;
  onAuthRequired?: () => void;
}

const fadeInAnimation = {
  animation: 'fadeIn 0.3s ease-in-out',
  '@keyframes fadeIn': {
    '0%': { opacity: 0 },
    '100%': { opacity: 1 },
  },
};

const actionIconButtonSx = {
  color: '#666666',
  p: 0.5,
};

const actionIcons = [
  { icon: FavoriteBorderIcon, key: 'like' },
  { icon: CommentOutlinedIcon, key: 'comment' },
  { icon: SendOutlinedIcon, key: 'share' },
];

export default function PostCard({ post, onAuthRequired }: PostCardProps) {
  const { isAuthenticated } = useAuth();

  const handleInteraction = () => {
    if (!isAuthenticated) {
      onAuthRequired?.();
      return;
    }
    alert('Function not implemented');
  };

  const formatTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <Box
      sx={{
        bgcolor: '#00000008',
        borderRadius: '21px',
        p: 1,
        maxWidth: '554px',
        ...fadeInAnimation,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          border: '1px solid #e0e0e0',
          borderRadius: '18px',
          overflow: 'hidden',
          bgcolor: 'white',
          boxShadow: 'none',
        }}
      >
        <Box sx={{ p: 1.5, pb: 2 }}>
          <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
            <Avatar
              sx={{
                width: 48,
                height: 48,
                bgcolor: 'primary.main',
                fontSize: '18px',
                borderRadius: '8px',
              }}
            >
              {post.author.charAt(0).toUpperCase()}
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography
                variant="subtitle1"
                fontWeight={600}
                sx={{
                  fontSize: '16px',
                  lineHeight: 1.5,
                  mb: 0.25,
                  color: '#333333',
                }}
              >
                {post.author}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  fontSize: '14px',
                  color: '#999999',
                }}
              >
                {formatTime(post.timestamp)}
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={1.5} alignItems="flex-start">
            <Box
              sx={{
                fontSize: '24px',
                lineHeight: 1,
                width: 48,
                textAlign: 'center',
                pt: 0.5,
              }}
            >
              😟
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography
                variant="body1"
                sx={{
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  fontSize: '16px',
                  lineHeight: 1.6,
                  color: '#333333',
                }}
              >
                {post.content}
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Paper>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: 2,
          pt: 1,
          pb: 0.5,
          px: 1,
          minHeight: '20px',
        }}
      >
        {actionIcons.map(({ icon: Icon, key }) => (
          <IconButton key={key} onClick={handleInteraction} size="small" sx={actionIconButtonSx}>
            <Icon sx={{ fontSize: '20px' }} />
          </IconButton>
        ))}
      </Box>
    </Box>
  );
}
