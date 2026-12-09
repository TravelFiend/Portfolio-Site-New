import PropTypes from 'prop-types';

const TextBlock = ({ header, description }) => {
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

TextBlock.propTypes = {
  header: PropTypes.string,
  description: PropTypes.string
};

export default TextBlock;
