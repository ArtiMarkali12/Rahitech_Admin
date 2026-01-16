// import { Link } from "react-router-dom";
// import "./Navbar.css";

// const Navbar = () => {
//   return (
//     <div className="navbar">
//       <div className="navbar-left">
//         <h3>Admin Panel</h3>
//       </div>

//       <div className="navbar-right">
//         <div className="user-menu">
//           <button className="user-btn">👤 Admin</button>
//           <div className="dropdown-menu">
//             <Link to="/admin/profile">Profile</Link>
//             <hr />
//             <Link to="/logout">Logout</Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Navbar;




import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ onToggleSidebar }) => {
  return (
    <div className="navbar">
      <div className="navbar-left">
        {/* ☰ Hamburger – mobile only */}
        <button className="menu-toggle" onClick={onToggleSidebar}>
          ☰
        </button>

        <h3>Admin Panel</h3>
      </div>

      <div className="navbar-right">
        <div className="user-menu">
          <button className="user-btn">👤 Admin</button>
          <div className="dropdown-menu">
            <Link to="/admin/profile">Profile</Link>
            <hr />
            <Link to="/logout">Logout</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
