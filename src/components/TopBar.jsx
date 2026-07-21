import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew'
import HomeIcon from '@mui/icons-material/Home'
import { useNavigate } from 'react-router-dom'

/**
 * Shared top navigation bar (WeChat-mini-program style).
 * @param {object} props
 * @param {string} props.title bar title
 * @param {boolean} [props.showBack=true] whether to show the back button
 * @param {boolean} [props.showHome=false] whether to show a home shortcut
 * @param {() => void} [props.onBack] custom back handler (defaults to navigate(-1))
 */
export default function TopBar({ title, showBack = true, showHome = false, onBack }) {
  const navigate = useNavigate()

  const handleBack = () => {
    if (onBack) {
      onBack()
    } else {
      navigate(-1)
    }
  }

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: '#f6f7fb',
        color: 'text.primary',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Toolbar sx={{ minHeight: 52, px: 0.5 }}>
        {showBack ? (
          <IconButton edge="start" onClick={handleBack} aria-label="返回" size="large">
            <ArrowBackIosNewIcon fontSize="small" />
          </IconButton>
        ) : (
          // Spacer keeps title alignment identical on the home page.
          <span className="inline-block w-12" />
        )}
        <Typography
          variant="subtitle1"
          component="h1"
          fontWeight={700}
          noWrap
          className="font-serif-title"
          sx={{ flexGrow: 1, textAlign: 'center' }}
        >
          {title}
        </Typography>
        {showHome ? (
          <IconButton edge="end" onClick={() => navigate('/')} aria-label="回到书架" size="large">
            <HomeIcon fontSize="small" />
          </IconButton>
        ) : (
          <span className="inline-block w-12" />
        )}
      </Toolbar>
    </AppBar>
  )
}
