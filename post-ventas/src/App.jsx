import MyRoutes from './routers/routes';
import { GlobalStyles } from './styles/GlobalStyles';
import { Device } from './styles/breakpoints';
import styled, { ThemeProvider } from 'styled-components';
import { Sidebar } from '/src/components/organismos/sidebar/Sidebar.jsx';

import { useThemeStore } from './store/ThemeStore';
import { useState } from 'react';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { themeStyle } = useThemeStore();
  return (
    <ThemeProvider theme={themeStyle}>
      <Container className={sidebarOpen ? "active" : ""}>
        <GlobalStyles />
        <section className='contentSidebar'>
          <Sidebar state{...sidebarOpen} setState={() => setSidebarOpen(!sidebarOpen)} />
        </section>
        <section className='contentMenuHambur'>
          Menu Hamb
        </section>
        <section className='contentRouters'>
          <MyRoutes />
        </section>
      </Container>
    </ThemeProvider>

  );
}

const Container = styled.main`
  display: grid;
  grid-template-columns: 1fr;
  transition: all 0.3s ease-in-out;
  color:${({theme})=>theme.text};
  .contentSidebar {
    display: none;
    background-color: #1f25c9;
  }
  .contentMenuHambur {
    position: absolute;
    /* background-color: #982020; */
  }
  .contentRouters {
    /* background-color: yellow; */
    grid-column: 1;
    width: 100%;
  }

  @media ${Device.tablet} {
    grid-template-columns: 88px 1fr;
    &.active{
    grid-template-columns: 260px 1fr;

    }
    .contentSidebar {
      display: initial;
    }

    .contentMenuHamburger {
      display: none;
    }

    .contentRouters {
      grid-column: 2;
    }
  }
`;

export default App;
