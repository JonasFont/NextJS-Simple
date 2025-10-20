//importa a função configureStore do Redux Toolkit para criar o store
import { configureStore } from "@reduxjs/toolkit";
//importa o reducer resposavel pela autenticação (slice)
import authReducer from "./authSlice"

//cria e exporta o store do redu com o reducer "auth"
//ConfigureStore automaticamente configura o middleWares uteis e devTools.
export const store = configureStore({
    reducer: {
        auth: authReducer, //Aqui definimos o nome da fatia 'auth' e o reducer associado
    },
});