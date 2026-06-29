import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const Logo = () => (
  <Link to="/" className="flex items-center gap-2 group">
    <img
      src={logo}
      alt="GloryTecks logo"
      className="h-12 w-12 object-contain transition-smooth group-hover:scale-105"
    />
    <div className="leading-tight">
      <div className="text-lg font-bold gradient-text">GloryTecks</div>
      <div className="text-[10px] text-muted-foreground tracking-widest uppercase">Learn · Build · Glow</div>
    </div>
  </Link>
);

export default Logo;
