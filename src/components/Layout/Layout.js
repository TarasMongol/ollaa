import styles from './Layout.module.css';
import Header from '../Header/Header';
import Nav from '../Nav/Nav';
import Main from '../Main/Main';
import Sidebar from '../Sidebar/Sidebar';
import Footer from '../Footer/Footer';

const Layout = () => {
      const navItems = [
        { label: "Домой", href: "#" },
        { label: "Компоненты", href: "#components" },
        { label: "Контакты", href: "#contacts" }
      ];

      const sidebarLinks = [
        { label: "Документация", href: "#docs" },
        { label: "Быстрый старт", href: "#start" },
        { label: "О проекте", href: "#about" }
      ];

      return (
        <>
          <Header version="v1.0" subtitle="Макет страницы на React (JSX)" />
          <Nav items={navItems} />
          <div className="layout">
            <Main />
            <Sidebar sections={sidebarLinks} />
          </div>
          <Footer />
        </>
      );
    };

export default Layout;
