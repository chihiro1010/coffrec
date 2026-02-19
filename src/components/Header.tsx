import siteLogoImg from "../assets/logo.webp";

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-center border-b border-[#e8d8d0] bg-white/90 px-4 shadow-sm backdrop-blur-sm">
      <img src={siteLogoImg} alt="サイトロゴ" className="h-7" />
    </header>
  );
};

export default Header;
