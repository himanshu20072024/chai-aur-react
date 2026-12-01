import React from 'react'
import './App.css'
import {ThemeProvider} from './contexts/theme'
import Card from './components/Card';
import PageThemeProvider from './contexts/pageTheme'


function App() {

  const [pageDark, setPageDark] = React.useState(false);
  
  const [themeMode, setThemeMode] = React.useState("light");

  const lightTheme = () => {
    setThemeMode("light");
  }

  const darkTheme = () => {
    setThemeMode('dark');
  }

  //actually changing theme 
  React.useEffect(() => {
    document.querySelector('html').classList.remove("light", "dark");
    document.querySelector('html').classList.add(themeMode);
  }, [themeMode])

  return (
    <PageThemeProvider value={{pageDark, setPageDark}}>
      <ThemeProvider value={{themeMode, darkTheme, lightTheme}}>
        <div className={`flex flex-wrap min-h-screen items-center ${pageDark ? "bg-gray-900" : "bg-white"}`}>
            <div className="w-full">

                

                <div className="w-full max-w-sm mx-auto">
                    <Card />
                </div> 
            </div>
        </div>
      </ThemeProvider>
    </PageThemeProvider>
  )
}

export default App
