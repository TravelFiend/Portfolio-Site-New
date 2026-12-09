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
        <img
          key={alt}
          className={`composition__image composition__photo--p${idx + 1}`}
          src={`/assets/${image}.webp`}
          alt={alt}
          width={600}
          height={797}
          loading="lazy"
        />
      ))}
    </div>
  );
};

export default Composition;
