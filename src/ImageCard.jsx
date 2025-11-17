function ImageCard({ url, title, description, author, uploadedDatetime }) {
    const cardStyle = {
      border: '1px solid #e0e0e0',
      borderRadius: '10px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      overflow: 'hidden',
      textAlign: 'center',
      backgroundColor: 'white'
    };
    
    return (
      <div style={cardStyle}>
        <img src={url} alt={title} style={{width: '100%', height: '200px', objectFit: 'cover'}} />
        <div style={{padding: '16px'}}>
          <h3>{title}</h3>
          <p>{description}</p>
          <p style={{color: '#888', fontSize: '0.9em'}}><strong>Author:</strong> {author}</p>
          <p style={{color: '#888', fontSize: '0.9em'}}><strong>Uploaded:</strong> {uploadedDatetime}</p>
        </div>
      </div>
    );
  }
  
  export default ImageCard;