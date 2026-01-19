import { useState } from 'react';
import {
  Paper,
  TextField,
  IconButton,
  Box,
  Button,
  Typography,
} from '@mui/material';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import CodeIcon from '@mui/icons-material/Code';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import MicIcon from '@mui/icons-material/Mic';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import SendIcon from '@mui/icons-material/Send';
import EmojiEmotionsIcon from '@mui/icons-material/EmojiEmotions';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { useAuth } from '../context/AuthContext';
import { usePosts } from '../context/PostContext';

interface PostEditorProps {
  onAuthRequired?: () => void;
}

const fadeInAnimation = {
  animation: 'fadeIn 0.3s ease-in-out',
  '@keyframes fadeIn': {
    '0%': { opacity: 0 },
    '100%': { opacity: 1 },
  },
};

const Divider = () => (
  <Box sx={{ width: '1px', height: '24px', bgcolor: '#0000001A', mx: 0.25 }} />
);

export default function PostEditor({ onAuthRequired }: PostEditorProps) {
  const [content, setContent] = useState('');
  const [boldActive, setBoldActive] = useState(true);
  const { isAuthenticated, user } = useAuth();
  const { addPost } = usePosts();

  const handlePublish = () => {
    if (!isAuthenticated || !user) {
      onAuthRequired?.();
      return;
    }
    if (content.trim()) {
      addPost(content.trim(), user.email);
      setContent('');
    }
  };

  const handleOtherButton = () => {
    if (!isAuthenticated) {
      onAuthRequired?.();
      return;
    }
    alert('Function not implemented');
  };

  const handleInteraction = () => {
    if (!isAuthenticated) {
      onAuthRequired?.();
    }
  };

  const handleButtonClick = (callback: () => void) => {
    if (!isAuthenticated) {
      onAuthRequired?.();
      return;
    }
    callback();
  };

  const formatIconButtonSx = {
    p: 0.5,
    minWidth: '28px',
    width: '28px',
    height: '28px',
    bgcolor: 'transparent',
    borderRadius: 0,
    color: '#333333',
  };

  const bottomIconButtonSx = {
    p: 0.75,
    minWidth: '32px',
    width: '32px',
    height: '32px',
    bgcolor: 'transparent',
    borderRadius: 0,
    color: '#666666',
  };

  const formattingIcons = [
    { icon: FormatListBulletedIcon, key: 'bullet' },
    { icon: FormatListNumberedIcon, key: 'numbered' },
  ];

  const textFormatIcons = [
    { icon: FormatQuoteIcon, key: 'quote' },
    { icon: CodeIcon, key: 'code' },
  ];

  const bottomIcons = [
    { icon: MicIcon, key: 'mic' },
    { icon: CameraAltIcon, key: 'camera' },
  ];

  return (
    <Box
      sx={{
        bgcolor: '#00000008',
        borderRadius: '18px',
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
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
            px: { xs: 1, sm: 1.5 },
            py: 1,
            bgcolor: 'white',
            minHeight: '48px',
            overflowX: 'auto',
            overflowY: 'hidden',
            '&::-webkit-scrollbar': { display: 'none' },
            scrollbarWidth: 'none',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: { xs: 0.25, sm: 0.5 },
              bgcolor: '#f0f0f0',
              border: '1px solid #e0e0e0',
              borderRadius: '10px',
              p: { xs: 0.375, sm: 0.5 },
              flexShrink: 0,
            }}
          >
            <Button
              endIcon={<ArrowDropDownIcon sx={{ fontSize: '14px', ml: 0.5, color: '#666666' }} />}
              onClick={handleOtherButton}
              sx={{
                textTransform: 'none',
                color: '#333333',
                minWidth: 'auto',
                px: { xs: 1, sm: 1.25 },
                py: 0.375,
                fontSize: { xs: '12px', sm: '13px' },
                fontWeight: 400,
                bgcolor: '#FFFFFF',
                borderRadius: '7px',
                flexShrink: 0,
              }}
            >
              Paragraph
            </Button>
            <Divider />
            <IconButton
              onClick={() => handleButtonClick(() => {
                handleOtherButton();
                setBoldActive(!boldActive);
              })}
              sx={{ ...formatIconButtonSx, bgcolor: '#FFFFFF', borderRadius: '7px' }}
            >
              <Typography sx={{ fontSize: '13px', fontWeight: 700 }}>B</Typography>
            </IconButton>
            <IconButton onClick={handleOtherButton} sx={formatIconButtonSx}>
              <Typography sx={{ fontSize: '13px', fontStyle: 'italic', fontWeight: 600 }}>I</Typography>
            </IconButton>
            <IconButton onClick={handleOtherButton} sx={formatIconButtonSx}>
              <Typography sx={{ fontSize: '13px', textDecoration: 'underline', fontWeight: 400 }}>U</Typography>
            </IconButton>
            <Divider />
            {formattingIcons.map(({ icon: Icon, key }) => (
              <IconButton key={key} onClick={handleOtherButton} sx={formatIconButtonSx}>
                <Icon sx={{ fontSize: '16px' }} />
              </IconButton>
            ))}
            <Divider />
            {textFormatIcons.map(({ icon: Icon, key }) => (
              <IconButton key={key} onClick={handleOtherButton} sx={formatIconButtonSx}>
                <Icon sx={{ fontSize: '16px' }} />
              </IconButton>
            ))}
          </Box>

          <Box sx={{ flexGrow: 1, minWidth: { xs: '8px', sm: '16px' } }} />

          <IconButton
            onClick={handleOtherButton}
            sx={{
              p: 0.5,
              minWidth: '35px',
              width: '35px',
              height: '35px',
              bgcolor: '#ffebee',
              borderRadius: '4px',
              color: '#d32f2f',
              flexShrink: 0,
            }}
          >
            <DeleteIcon sx={{ fontSize: '16px' }} />
          </IconButton>
        </Box>

        <Box
          onClick={!isAuthenticated ? handleInteraction : undefined}
          sx={{
            p: 2,
            pt: 0,
            borderBottom: '1px solid #e0e0e0',
            bgcolor: 'white',
            cursor: !isAuthenticated ? 'pointer' : 'text',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, bgcolor: 'white', minHeight: '100px' }}>
            <EmojiEmotionsIcon
              sx={{ color: '#999999', fontSize: '20px', mt: 0.5, cursor: 'pointer', flexShrink: 0 }}
              onClick={handleInteraction}
            />
            <TextField
              multiline
              value={content}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                if (!isAuthenticated) {
                  onAuthRequired?.();
                  return;
                }
                setContent(e.target.value);
              }}
              onClick={!isAuthenticated ? handleInteraction : undefined}
              placeholder={isAuthenticated ? 'How are you feeling today?' : 'Sign in to post...'}
              fullWidth
              variant="standard"
              InputProps={{
                disableUnderline: true,
              }}
              sx={{
                '& .MuiInputBase-input': {
                  fontSize: '15px',
                  lineHeight: '1.6',
                  color: '#333333',
                  padding: 0,
                  cursor: !isAuthenticated ? 'pointer' : 'text',
                  '&::placeholder': {
                    color: '#999999',
                    opacity: 1,
                  },
                },
              }}
            />
          </Box>
        </Box>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 1.5,
            py: 1.25,
            bgcolor: 'white',
            minHeight: '56px',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0, borderRadius: '6px', overflow: 'hidden' }}>
            <IconButton
              onClick={handleOtherButton}
              sx={{ ...bottomIconButtonSx, bgcolor: '#f0f0f0', borderRadius: '10px', color: '#333333' }}
            >
              <AddIcon sx={{ fontSize: '18px' }} />
            </IconButton>
            {bottomIcons.map(({ icon: Icon, key }) => (
              <IconButton key={key} onClick={handleOtherButton} sx={bottomIconButtonSx}>
                <Icon sx={{ fontSize: '18px' }} />
              </IconButton>
            ))}
          </Box>
          <IconButton onClick={handlePublish} sx={{ p: 0.75, color: content.trim() ? '#5057EA' : '#bdbdbd' }}>
            <SendIcon sx={{ fontSize: '20px' }} />
          </IconButton>
        </Box>
      </Paper>
    </Box>
  );
}
