interface CompositionProps {
  pic1: {
    image: string
    alt: string
  }
  pic2: {
    image: string
    alt: string
  }
  pic3: {
    image: string
    alt: string
  }
}

const Composition = ({ pic1, pic2, pic3 }: CompositionProps) => {
  return (
    <div className="composition">
      {[pic1, pic2, pic3].map(({ image, alt }, idx) => (
        <picture
          key={alt}
          className="composition__photo"
        >
          <source srcSet={`/assets/${image}.webp`} type="image/webp" />
          <source srcSet={`/assets/${image}.jpg`} type="image/jpeg" />
          <img
            className={`composition__image composition__photo--p${idx + 1}`}
            src={`/assets/${image}.jpg`}
            alt={alt}
            loading="lazy"
          />
        </picture>
      ))}
    </div>
  );
};

export default Composition;
