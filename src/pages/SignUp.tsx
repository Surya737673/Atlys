import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  Stack,
} from '@mui/material';
import LoginIcon from '@mui/icons-material/Login';
import { useAuth } from '../context/AuthContext';

const slideUpAnimation = {
  animation: 'slideUp 0.3s ease-out',
  '@keyframes slideUp': {
    '0%': { transform: 'translateY(20px)', opacity: 0 },
    '100%': { transform: 'translateY(0)', opacity: 1 },
  },
};

const textFieldSx = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '8px',
    bgcolor: 'rgba(244, 244, 244, 1)',
    '& fieldset': { border: '1px solid #e0e0e0' },
    '&.Mui-focused fieldset': { border: '1px solid #1976d2' },
  },
  '& .MuiInputBase-input': { py: 1.25 },
};

const labelSx = {
  mb: 1,
  color: 'rgba(0, 0, 0, 1)',
  fontWeight: 600,
  fontSize: '14px',
};

export default function SignUp() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    signup(email, password) ? navigate('/') : setError('Something went wrong. Please try again.');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        p: 2,
      }}
    >
      <Box
        sx={{
          width: { xs: '90%', sm: '498px' },
          maxWidth: '498px',
          m: { xs: 1, sm: 2 },
          bgcolor: 'rgba(235, 235, 235, 1)',
          borderRadius: '21px',
          p: { xs: 0.75, sm: 1 },
          display: 'flex',
          flexDirection: 'column',
          ...slideUpAnimation,
        }}
      >
        <Paper
          sx={{
            width: '100%',
            p: { xs: 3, sm: 5 },
            borderRadius: '18px',
            bgcolor: 'rgba(255, 255, 255, 1)',
            border: '1px solid #e0e0e0',
            boxShadow: 'none',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: { xs: 2, sm: 3 } }}>
            <Box
              sx={{
                width: { xs: '48px', sm: '53px' },
                height: { xs: '48px', sm: '53px' },
                borderRadius: '10px',
                bgcolor: '#f5f5f5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <LoginIcon sx={{ fontSize: { xs: 20, sm: 24 }, color: '#333333' }} />
            </Box>
          </Box>
          <Typography
            variant="h4"
            component="h2"
            align="center"
            sx={{ mb: 1, color: 'rgba(0, 0, 0, 1)', fontSize: { xs: '18px', sm: '20px' }, fontWeight: 700, lineHeight: '21px' }}
          >
            Create an account to continue
          </Typography>
          <Typography
            variant="body1"
            align="center"
            sx={{ mb: { xs: 3, sm: 4 }, color: '#666666', fontSize: { xs: '13px', sm: '14px' }, fontWeight: 400, lineHeight: '21px' }}
          >
            Create an account to access all the features on this app
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: { xs: 2, sm: 3 }, borderRadius: '8px' }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <Stack spacing={{ xs: 1.5, sm: 2 }} sx={{ mt: 1 }}>
              <Box>
                <Typography variant="body2" sx={labelSx}>Email or username</Typography>
                <TextField
                  type="email"
                  variant="outlined"
                  value={email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                  placeholder="Enter your email or username"
                  autoComplete="email"
                  fullWidth
                  required
                  sx={textFieldSx}
                />
              </Box>

              <Box>
                <Typography variant="body2" sx={labelSx}>Password</Typography>
                <TextField
                  type="password"
                  variant="outlined"
                  value={password}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="new-password"
                  fullWidth
                  required
                  sx={textFieldSx}
                />
              </Box>

              <Box>
                <Typography variant="body2" sx={labelSx}>Confirm Password</Typography>
                <TextField
                  type="password"
                  variant="outlined"
                  value={confirmPassword}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setConfirmPassword(e.target.value)}
                  placeholder="Enter your password again"
                  autoComplete="new-password"
                  fullWidth
                  required
                  sx={textFieldSx}
                />
              </Box>

              <Box sx={{ mt: { xs: 2, sm: 3 } }}>
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  size="large"
                  sx={{
                    textTransform: 'none',
                    py: { xs: 0.875, sm: 1 },
                    borderRadius: '8px',
                    fontSize: { xs: '15px', sm: '16px' },
                    fontWeight: 600,
                    bgcolor: 'rgba(80, 87, 234, 1)',
                  }}
                >
                  Sign Up
                </Button>
              </Box>
            </Stack>
          </form>
        </Paper>

        <Box sx={{ mt: { xs: 1.5, sm: 2.5 }, mb: { xs: 0.75, sm: 1 }, textAlign: 'center', px: 1 }}>
          <Typography variant="body2" sx={{ fontSize: { xs: '13px', sm: '14px' } }}>
            Already have an account?{' '}
            <Button
              component={Link}
              to="/signin"
              sx={{
                textTransform: 'none',
                minWidth: 'auto',
                p: 0,
                ml: 0.5,
                color: '#1976d2',
                fontWeight: 600,
                fontSize: { xs: '13px', sm: '14px' },
              }}
            >
              Sign In
            </Button>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
