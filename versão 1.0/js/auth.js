// js/auth.js - VERSÃO ATUALIZADA COM SUPABASE

import * as dom from './dom.js';
import * as state from './state.js';
import { setupUIForUser } from './ui.js';
import { supabaseClient } from './supabaseClient.js'; // <-- Importando nossa conexão

/**
 * Lida com o login do usuário usando o Supabase.
 * Esta função agora é 'async' porque ela espera uma resposta da internet.
 */
export async function handleLogin(event) {
    event.preventDefault();
    dom.loginError.classList.add('hidden'); // Esconde o erro antigo

    const email = dom.loginForm.username.value; // O campo ainda é 'username' no HTML
    const password = dom.loginForm.password.value;

    // Tenta fazer o login com o Supabase
    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password,
    });

    if (error) {
        console.error('Erro no login:', error.message);
        dom.loginError.textContent = 'Email ou senha inválidos.'; // Mensagem de erro para o usuário
        dom.loginError.classList.remove('hidden');
        return; // Para a execução se deu erro
    }

    // Se o login for bem-sucedido, o Supabase nos dá os dados do usuário
    console.log('Login bem-sucedido:', data.user);

    // Guardamos uma versão simplificada do usuário no nosso estado
    state.setLoggedInUser({
        id: data.user.id,
        email: data.user.email,
        // Por enquanto, vamos definir todos como 'admin' para ter acesso a tudo.
        // No futuro, podemos criar uma tabela de 'perfis' para gerenciar isso.
        role: 'admin', 
        username: data.user.email.split('@')[0] // Um nome de usuário simples a partir do email
    });

    dom.loginView.classList.add('hidden');
    dom.appContainer.classList.remove('hidden');
    setupUIForUser();
}

/**
 * Lida com o logout do usuário usando o Supabase.
 */
export async function handleLogout() {
    // Pede ao Supabase para invalidar a sessão do usuário
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        console.error('Erro no logout:', error);
        alert('Não foi possível fazer o logout.');
        return;
    }
    
    // Se o logout deu certo, resetamos o estado e a UI
    state.setLoggedInUser(null);
    dom.appContainer.classList.add('hidden');
    dom.loginView.classList.remove('hidden');
    dom.loginForm.reset();
}


// --- Funções Antigas (Desativadas por enquanto) ---
// O gerenciamento de usuários agora será feito pelo Supabase.
// No futuro, recriaremos a tela "Gerenciar Usuários" para interagir com o banco de dados.

export function handleAddUser(event) {
    event.preventDefault();
    alert('Função desativada. O cadastro de usuários agora é feito pelo Supabase.');
}

export function handleDeleteUser(username) {
    alert('Função desativada. O gerenciamento de usuários agora é feito pelo Supabase.');
}

export function renderUsersList() {
    dom.usersList.innerHTML = `<p class="text-gray-500">O gerenciamento de usuários será recriado para usar o banco de dados.</p>`;
}