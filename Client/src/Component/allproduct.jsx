import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import '../Stylespage/product.css'
import { Link } from 'react-router-dom';


const images = [
  {
    url: 'https://i.pinimg.com/564x/b6/9e/ae/b69eae05a3819a5029745474dcbaa50b.jpg',
    title: 'Lenovo Gaming',
    width: '40%',
    ink:"/Laptops"
  },
  {
    url: 'https://i.pinimg.com/564x/d0/1d/54/d01d541896a470e2369443ae13271e23.jpg',
    title: 'Best Cooling PC',
    width: '30%',
    ink:"/Monpc"
  },
  {
    url: 'https://i.pinimg.com/564x/2a/43/31/2a4331b5d26ecfb3627ad764ba4a19ea.jpg',
    title: 'SuperFast Gaming PC',
    width: '30%',
    ink:"#"
  },
  {
    url: 'https://i.pinimg.com/736x/62/db/66/62db66954356e6a3f382d96a7d32831a.jpg',
    title: 'Asus Gaming',
    width: '40%',
    ink:"#"
  },
  {
    url: 'https://i.pinimg.com/564x/3f/26/24/3f2624f7f124abac1338e17fcbfd2254.jpg',
    title: 'Dell PC',
    width: '30%',
    ink:"#"
  },
  {
    url: 'https://i.pinimg.com/564x/80/58/f0/8058f03035c361460ed3ca40369ba1b6.jpg',
    title: 'Dell G15 Gaming ',
    width: '30%',
    ink:"/Laptops"
  },
];

const ImageButton = styled(ButtonBase)(({ theme }) => ({
  position: 'relative',
  height: 200,
  [theme.breakpoints.down('sm')]: {
    width: '100% !important', // Overrides inline-style
    height: 100,
  },
  '&:hover, &.Mui-focusVisible': {
    zIndex: 1,
    '& .MuiImageBackdrop-root': {
      opacity: 0.15,
    },
    '& .MuiImageMarked-root': {
      opacity: 0,
    },
    '& .MuiTypography-root': {
      border: '4px solid currentColor',
    },
  },
}));

const ImageSrc = styled('span')({
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  backgroundSize: 'cover',
  backgroundPosition: 'center 40%',
});

const Image = styled('span')(({ theme }) => ({
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.palette.common.white,
}));

const ImageBackdrop = styled('span')(({ theme }) => ({
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  backgroundColor: theme.palette.common.black,
  opacity: 0.4,
  transition: theme.transitions.create('opacity'),
}));

const ImageMarked = styled('span')(({ theme }) => ({
  height: 3,
  width: 18,
  backgroundColor: theme.palette.common.white,
  position: 'absolute',
  bottom: -2,
  left: 'calc(50% - 9px)',
  transition: theme.transitions.create('opacity'),
}));

export default function ButtonBaseDemo() {
  return (
<section >
  
<div className="title-holder">
            <h2 style={{textAlign:"center",}}>Looking for the Best Choice </h2>
            <div className="sub-title" style={{textAlign:"center"}}><h2>Slide into Our Categories</h2></div>
        </div>
    <Box sx={{ display: 'flex', flexWrap: 'wrap', minWidth: 300, width: '100%' }}>
      {images.map((image,i) => (
        <ImageButton
          focusRipple
          
          style={{
            width: image.width,
          }}
        >
           <Link to={'/Laptops'}>
          <ImageSrc style={{ backgroundImage: `url(${image.url})` }} className='mt-4' />
          <ImageBackdrop className="MuiImageBackdrop-root" />
          <Image>
            <Typography
              component="span"
              variant="subtitle1"
              color="inherit"
              sx={{
                position: 'relative',
                p: 4,
                pt: 2,
                pb: (theme) => `calc(${theme.spacing(1)} + 6px)`,
              }}
            >
              {image.title}
              <ImageMarked className="MuiImageMarked-root" />
            </Typography>
          </Image>
          </Link>
        </ImageButton>
      ))}
    </Box>
    
    </section>
  );
}
