import { createContext, useContext, useState, useEffect } from "react";
import { getHome } from "../api/user";

const HomeContext = createContext();

export function HomeProvider({ children }) {
  const [homeData, setHomeData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getHome();
        setHomeData(res?.data?.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  return (
    <HomeContext.Provider value={{ homeData, loading }}>
      {children}
    </HomeContext.Provider>
  );
}

export const useHome = () => useContext(HomeContext);