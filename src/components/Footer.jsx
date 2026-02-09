const Footer = () => {
  return (
    <footer className="bg-primary-700 text-white py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-lg font-semibold mb-2">Artisan Alley</p>
          <p className="text-sm opacity-90">
            &copy; {new Date().getFullYear()} Artisan Alley. All rights
            reserved.
          </p>
          <p className="text-xs mt-2 opacity-75">
            Premium art & craft supplies for creative minds
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
