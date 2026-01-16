import React from 'react';

const Index = () => {
  return (

    <div id="game-screen" class="screen">
        <div class="game-container">
            <header class="game-header">
                <div class="user-info">
                    <span class="username">Студент123</span>
                    <span class="balance">📊 [БАЛЛЫ] баллов</span>
                </div>
                <nav class="game-nav">
                    <button class="nav-btn" onclick="showLeaderboard()">
                        🏆 Рейтинг
                    </button>
                    <button class="nav-btn" onclick="logout()">
                        Выход
                    </button>
                </nav>
            </header>

            <div class="slot-machine">
                <div class="slot-machine-header">
                    <h2>Додэп зарплаты</h2>
                </div>

                <div class="slots-container">
                    <div class="slot-wrapper">
                        <div class="slot" id="slot1">
                            <div class="reel">
                                <div class="symbol">📚</div>
                                <div class="symbol">✏️</div>
                                <div class="symbol">🧠</div>
                                <div class="symbol">🎓</div>
                                <div class="symbol">🔥</div>
                                <div class="symbol">💯</div>
                                <div class="symbol">❌</div>
                            </div>
                        </div>
                    </div>
                    <div class="slot-wrapper">
                        <div class="slot" id="slot2">
                            <div class="reel">
                                <div class="symbol">✏️</div>
                                <div class="symbol">🧠</div>
                                <div class="symbol">🎓</div>
                                <div class="symbol">🔥</div>
                                <div class="symbol">💯</div>
                                <div class="symbol">❌</div>
                                <div class="symbol">📚</div>
                            </div>
                        </div>
                    </div>
                    <div class="slot-wrapper">
                        <div class="slot" id="slot3">
                            <div class="reel">
                                <div class="symbol">🧠</div>
                                <div class="symbol">🎓</div>
                                <div class="symbol">🔥</div>
                                <div class="symbol">💯</div>
                                <div class="symbol">❌</div>
                                <div class="symbol">📚</div>
                                <div class="symbol">✏️</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="win-message" id="win-message"></div>

                <div class="bet-section">
                    <h3>Выберите ставку</h3>
                    <div class="bet-buttons">
                        <button
                            class="bet-btn active"
                            data-bet="10"
                            onclick="selectBet(10)">
                            <span class="bet-amount">10</span>
                            <span class="bet-label">баллов</span>
                        </button>
                        <button
                            class="bet-btn"
                            data-bet="50"
                            onclick="selectBet(50)">
                            <span class="bet-amount">50</span>
                            <span class="bet-label">баллов</span>
                        </button>
                        <button
                            class="bet-btn"
                            data-bet="100"
                            onclick="selectBet(100)">
                            <span class="bet-amount">100</span>
                            <span class="bet-label">баллов</span>
                        </button>
                    </div>
                </div>

                <button class="spin-btn" id="spin-btn" onclick="spin()">
                    <span class="spin-text">Дэп</span>
                    <span class="spin-cost">Стоимость: 10 баллов</span>
                </button>
            </div>

            <div class="payout-table">
                <h3>Таблица выигрышей</h3>
                <div class="payout-grid">
                    <div class="payout-item">
                        <span>💯 💯 💯</span>
                        <span class="multiplier">x100</span>
                    </div>
                    <div class="payout-item">
                        <span>🎓 🎓 🎓</span>
                        <span class="multiplier">x50</span>
                    </div>
                    <div class="payout-item">
                        <span>🔥 🔥 🔥</span>
                        <span class="multiplier">x25</span>
                    </div>
                    <div class="payout-item">
                        <span>🧠 🧠 🧠</span>
                        <span class="multiplier">x15</span>
                    </div>
                    <div class="payout-item">
                        <span>📚 📚 📚</span>
                        <span class="multiplier">x10</span>
                    </div>
                    <div class="payout-item">
                        <span>✏️ ✏️ ✏️</span>
                        <span class="multiplier">x8</span>
                    </div>
                    <div class="payout-item">
                        <span>❌ ❌ ❌</span>
                        <span class="multiplier">x0</span>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div id="leaderboard-screen" class="screen">
        <div class="leaderboard-container">
            <button class="back-btn" onclick="backToGame()">
                ← Назад к игре
            </button>
            <h1>🏆 Рейтинг лучших лудоманов 🏆</h1>

            <div class="leaderboard-table">
                <div class="leaderboard-header">
                    <span>Место</span>
                    <span>Студент</span>
                    <span>Баллы</span>
                </div>
                <div class="leaderboard-row rank-1">
                    <span class="rank">🥇 1</span>
                    <span class="player">Юзер</span>
                    <span class="score">15 750</span>
                </div>
                <div class="leaderboard-row rank-2">
                    <span class="rank">🥈 2</span>
                    <span class="player">Юзер</span>
                    <span class="score">12 340</span>
                </div>
                <div class="leaderboard-row rank-3">
                    <span class="rank">🥉 3</span>
                    <span class="player">Юзер</span>
                    <span class="score">9 880</span>
                </div>
                <div class="leaderboard-row">
                    <span class="rank">4</span>
                    <span class="player">Юзер</span>
                    <span class="score">7 230</span>
                </div>
                <div class="leaderboard-row">
                    <span class="rank">5</span>
                    <span class="player">Юзер</span>
                    <span class="score">6 450</span>
                </div>
                <div class="leaderboard-row">
                    <span class="rank">6</span>
                    <span class="player">Юзер</span>
                    <span class="score">5 120</span>
                </div>
                <div class="leaderboard-row">
                    <span class="rank">7</span>
                    <span class="player">Юзер</span>
                    <span class="score">4 890</span>
                </div>
                <div class="leaderboard-row">
                    <span class="rank">8</span>
                    <span class="player">Юзер</span>
                    <span class="score">3 670</span>
                </div>
                <div class="leaderboard-row">
                    <span class="rank">9</span>
                    <span class="player">Юзер</span>
                    <span class="score">2 340</span>
                </div>
                <div class="leaderboard-row highlight">
                    <span class="rank">10</span>
                    <span class="player">Студент123 (Вы)</span>
                    <span class="score">1 000</span>
                </div>
            </div>
        </div>
    </div>


  );
};

export default Index;