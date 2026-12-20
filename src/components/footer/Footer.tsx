import './footer.css';

const Footer = (): JSX.Element => {
  return (
    <footer className='footer'>
      <div className='copy-right'>
        Copyright &copy; {new Date().getFullYear()} CADR &trade; Educational purposes
      </div>
    </footer>
  );
};

export default Footer;
