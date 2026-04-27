import * as React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';


export default function MediaCard({Data}) {
  return (
    <>
    <Grid container spacing={2} className='mt-2'>
       { 
       Data.map((d) => (
        <Grid item xs={12} sm={6} md={3}>
        <Card key={d.id} sx={{ maxWidth: 345 }}>
        <CardMedia
          sx={{ height: 140}}
          image={d.img}
          title="green iguana"
        />
        
        {<CardContent>
         <Typography gutterBottom variant="h5" component="div">
           {d.title}
          </Typography> 
          { <Typography variant="body2" color="text.secondary">
            Lizards are a widespread group of squamate reptiles, with over 6,000
            species, ranging across all continents except Antarctica
          </Typography> }
         </CardContent> }
        
        { <CardActions>
          <Button size="small">Share</Button>
          <Button size="small">Learn More</Button>
        </CardActions> }
      </Card>
      </Grid>
       ))
       }
    </Grid>
   
    </>
  );
}