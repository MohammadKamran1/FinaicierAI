import {createContext, useState} from "react";

export const SidebarContext = createContext();

export function SidebarContextProvider({children}){
    const [data, setData] = useState('Dashboard');
    const [login, setLogin] = useState(false);
    const [createOrder, setCreateOrder] = useState(false);
    const [orderFormRow, setOrderFormRow] = useState([{item:"", qty:"", rate:"", amount:""}]);

    const value = {
        data,
        setData,
        login,
        setLogin,
        createOrder,
        setCreateOrder,
        orderFormRow,
        setOrderFormRow
    }

    return <SidebarContext.Provider value={value}>
        {children}  
    </SidebarContext.Provider>
}