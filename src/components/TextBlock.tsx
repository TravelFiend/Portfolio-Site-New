interface TextBlockProps {
  header?: string
  description?: string
}

const TextBlock = ({ header, description }: TextBlockProps) => {
  return (
    <div className="text-block">
      <h2>{header}</h2>
      {description ? (
        // eslint-disable-next-line @eslint-react/dom-no-dangerously-set-innerhtml
        <p dangerouslySetInnerHTML={{ __html: description }} />
      ) : null}
    </div>
  );
};

export default TextBlock;
