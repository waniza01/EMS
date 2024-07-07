const Heading = ({ title, customStyle }) => {
  return (
    <h1 className={`font-extrabold font-serif text-3xl ${customStyle}`}>
      {title}
    </h1>
  );
};
export default Heading;
