//importa createSlice do redux toolkit
import { createSlice } from "@reduxjs/toolkit";

//Variavel para armazenar os dados do usuario carregados do sessionStorage.

let userData = null;

//verifica se o ambiente tem "window" (Evita erro em SSR)
//Se existir, tenta recuperar um usuario salvo no sessionStorage
if(typeof window !== "undefined"){
    const storedUser = sessionStorege.getItem("usuario"); //Pega string JSON
    if (storedUser) userData = JSON.parse(storedUser) //converte para o objeto JSON
}

//Cria o slice de autenticação com estado inicial e reducers
const authSlice = createSlice({
    name: "auth", //Nome da slice (indentificador)
    initianState: {
        user: userData, //se houver user no sessinStorage, incia com ele
    },
    reducer: {
        //Ação que configura o usuario no estado e salva no sessionStorage
        login: (state, action) => {
            state.user = action.payload; //autualiza estado redux
            sessionStorage.setItem("usuario", JSON.stringify(action.payload))
        }, 
        //Ação que limpa o usuario e remove do sessionStorage
        logout: (state) => {
            state.user = null //Limpa o estado do redux
            sessionStorage.removeItem("usuario"); //remove o usuario do sessionStorage
        },
    },
});
//Exporta as action para usar em components(dispatch(login(...)))
export const { login, logout} = authSlice;
//export o reducer padrão da slice para ser usado no store
export default authSlice.reducer;