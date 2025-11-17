import ImageCard from './ImageCard';

const images = [
  {
    url: 'https://picsum.photos/seed/sunset/400/300',
    title: 'Sunset',
    description: 'A beautiful sunset over the mountains.',
    author: 'Alice',
    uploadedDatetime: '25/09/2025, 12:00:00',
  },
  {
    url: 'https://picsum.photos/seed/forest/400/300',
    title: 'Forest',
    description: 'A dense forest with tall trees.',
    author: 'Bob',
    uploadedDatetime: '25/09/2025, 12:30:00',
  },
  {
    url: 'https://picsum.photos/seed/beach/400/300',
    title: 'Beach',
    description: 'Relaxing waves hitting the sandy beach.',
    author: 'Charlie',
    uploadedDatetime: '25/09/2025, 13:00:00',
  },
  {
    url: 'https://picsum.photos/seed/city/400/300',
    title: 'Cityscape',
    description: 'Skyscrapers lighting up the night sky.',
    author: 'Diana',
    uploadedDatetime: '25/09/2025, 13:30:00',
  },
  {
    url: 'https://picsum.photos/seed/desert/400/300',
    title: 'Desert',
    description: 'Golden sands stretching into the horizon.',
    author: 'Ethan',
    uploadedDatetime: '25/09/2025, 14:00:00',
  },
  {
    url: 'https://picsum.photos/seed/river/400/300',
    title: 'River',
    description: 'A calm river flowing through the valley.',
    author: 'Fiona',
    uploadedDatetime: '25/09/2025, 14:30:00',
  },
];

function App() {
  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '20px',
    padding: '40px',
    maxWidth: '1200px',
    margin: '0 auto'
  };

  return (
    <div>
      <h1 style={{textAlign: 'center'}}>Image Gallery</h1>
      <div style={gridStyle}>
        {images.map((img) => (
          <ImageCard 
            key={img.title}
            url={img.url}
            title={img.title}
            description={img.description}
            author={img.author}
            uploadedDatetime={img.uploadedDatetime}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
