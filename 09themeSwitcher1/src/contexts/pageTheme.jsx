
import {createContext, useContext} from 'react';

export const pageThemeContext = createContext();

const PageThemeProvider = pageThemeContext.Provider;

export default PageThemeProvider;

export function usePageTheme() {
    return useContext(pageThemeContext);
}