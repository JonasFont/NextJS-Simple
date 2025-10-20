"use cliente" //indica que este componente roda no cliente

import { useDispatch, useSelector } from "react-redux"; //Hook do redux
import { logout } from "@/store/authSlice"; //Ação do logout
import { useRouter } from "next/navigation"; //Hook de navegaçãoo do Next

export default function Header(){
    //pega o estado auth do redux
    const {user } = useSelector((state) => state.auth);
    //cria a função para disparar ações
    const dispatch = useDispatch();
    //router para redirecionamento programatico
    const router = useRouter();
    //função chamada quando usuario clica em "Sair"
    function handleLogout(){
        dispatch(logout());//dispara action que limpa state e sessionStorage
        router.push('/login');//redireciona para a pagina de login
    }
}