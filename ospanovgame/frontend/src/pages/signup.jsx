import React from 'react';

const SignUp = () => {
  return (

    <div id="auth-screen" class="screen active">
        <div class="auth-container">
            <h1 class="casino-title">🎲 [ПРИДУМАЙТЕ НАЗВАНИЕ]</h1>
            <div class="auth-tabs">
                <button class="tab-btn active" onclick="showLogin()">
                    Вход
                </button>
                <button class="tab-btn" onclick="showSignup()">
                    Регистрация
                </button>
            </div>
                <form id="signup-form" class="auth-form">
                <div class="form-group">
                    <label>Имя пользователя</label>
                    <input
                        type="text"
                        placeholder="Придумайте имя"
                        required />
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="Введите email"
                        required />
                </div>
                <div class="form-group">
                    <label>Пароль</label>
                    <input
                        type="password"
                        placeholder="Придумайте пароль"
                        required />
                </div>
                <div class="form-group">
                    <label>Подтвердите пароль</label>
                    <input
                        type="password"
                        placeholder="Повторите пароль"
                        required />
                </div>
                <button type="submit" class="btn btn-primary">
                    Создать аккаунт
                </button>
            </form>

        </div>
    </div>

  );
};

export default SignUp;
