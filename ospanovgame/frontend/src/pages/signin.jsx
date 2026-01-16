import React from 'react';

const SignIp = () => {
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

                <form id="login-form" class="auth-form active">
                    <div class="form-group">
                        <label>Имя пользователя</label>
                        <input type="text" placeholder="Введите имя" required />
                    </div>
                    <div class="form-group">
                        <label>Пароль</label>
                        <input
                            type="password"
                            placeholder="Введите пароль"
                            required />
                    </div>
                    <button type="submit" class="btn btn-primary">Войти</button>
                </form>

        </div>
    </div>

  );
};

export default SignIp;
