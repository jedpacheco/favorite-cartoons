function Image({ source, width, altText }) {
  return (
    <img
      className="cartoon-image"
      src={source}
      width={width}
      alt={altText}
    />
  );
}

export default Image;
