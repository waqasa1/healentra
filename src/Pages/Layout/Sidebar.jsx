import { NavLink } from "react-router-dom";
import { Dashboard, People, Settings } from "@mui/icons-material";
import dashboardIcon from '../../assets/dashboardicon.svg'
import settingicon from '../../assets/settingicon.svg'
import heathicon from '../../assets/healthicon.svg'
import messageicon from "../../assets/messageicon.svg"
import calendericon from '../../assets/calendericon.svg'
import hamburgericon from "../../assets/hamburger.svg"
import "../../styles/layout.css"

export default function Sidebar() {
  return (
    <div className="sidebar">
      <NavLink style={{marginBottom:'50px'}}  to="/"><img src={hamburgericon} alt="hamburger icon"  /></NavLink>
      <NavLink to="/" ><img src={dashboardIcon} alt="Dashboard Icon" /></NavLink>
      <NavLink to="/"><img src={settingicon} alt="setting icon"  /></NavLink>
      <NavLink to="/"><img src={heathicon} alt="health icon" /></NavLink>
      <NavLink to="/"><img src={messageicon} alt="message icon"  /></NavLink>
      <NavLink to="/"><img src={calendericon} alt="calender icon"  /></NavLink>
    </div>
  );
}
