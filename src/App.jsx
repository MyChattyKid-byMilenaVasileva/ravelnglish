const program = [
  {
    title: "1. Аэропорт без стресса",
    text: "Регистрация, паспортный контроль, вопросы на таможне - все на английском.",
    result: "Уверенность уже в первые часы за границей.",
  },
  {
    title: "2. В отеле: заселение и помощь",
    text: "Как попросить сменить номер, вызвать уборку или спросить про Wi-Fi.",
    result: "Практика вежливых фраз и повседневной лексики.",
  },
  {
    title: "3. Кафе и рестораны",
    text: "Заказ еды, вопросы про аллергены, счет и чаевые.",
    result: "Развитие словаря и уверенности в общении.",
  },
  {
    title: "4. На улице: ориентирование и просьбы",
    text: "Как спросить дорогу, вызвать такси или найти аптеку.",
    result: "Понимание устной речи и произношения в реальных ситуациях.",
  },
  {
    title: "5. Экстренные случаи",
    text: "Потеря вещей, болезнь, помощь полиции - все это на английском.",
    result: "Важные фразы, которые могут спасти отпуск.",
  },
  {
    title: "6-8. Туризм и развлечения",
    text: "Покупка билетов, экскурсии, общение с гидами, музеи и парки.",
    result: "Погружение в культурный контекст через язык.",
  },
  {
    title: "9. Дружба в путешествиях",
    text: "Как познакомиться с другими детьми или подростками за границей.",
    result: "Игровая практика диалогов и неформального общения.",
  },
  {
    title: "10. Дипломный проект: Мой идеальный отпуск",
    text: "Ребенок планирует воображаемое путешествие и представляет его на английском.",
    result: "Развитие связной речи и творческого самовыражения.",
  },
];

const features = [
  "Акцент на практическую, живую речь, а не на грамматику ради грамматики.",
  "Все ситуации взяты из реальной жизни путешественника.",
  "Интерактивные задания: ролевые игры, аудиоситуации, мини-квесты.",
  "Ребенок выходит на уровень A2-B1 за курс.",
];

const requirements = [
  "Стационарный компьютер или ноутбук с наушниками и микрофоном.",
  "Стабильный интернет и Zoom.",
];

const schedule = [
  "Четверг, 15:00 (МСК) - группа 4-5 класс",
  "Пятница, 15:30 (МСК) - группа 6-8 класс",
];

export default function App() {
  return (
    <div className="page">
      <div className="background-glow glow-one"></div>
      <div className="background-glow glow-two"></div>
      <div className="background-glow glow-three"></div>

      <main className="container">
        <section className="hero card">
          <div className="hero-content">
            <div className="badge">Курс для детей и подростков</div>
            <h1>Английский для путешествий</h1>
            <p className="hero-text">
              Мечтаете свободно общаться за границей - от заказа кофе до поиска
              потерянного чемодана? Этот курс научит вашего ребенка реальному
              разговорному английскому, который пригодится в отпуске, поездках и
              будущих путешествиях.
            </p>

            <div className="hero-buttons">
              <a className="button button-primary" href="#signup">
                Записаться на курс
              </a>
              <a className="button button-secondary" href="#program">
                Посмотреть программу
              </a>
            </div>

            <div className="stats">
              <div className="stat-box">
                <span className="stat-label">Формат</span>
                <strong>Онлайн</strong>
              </div>
              <div className="stat-box">
                <span className="stat-label">Группы</span>
                <strong>До 6 детей</strong>
              </div>
              <div className="stat-box">
                <span className="stat-label">Уровень</span>
                <strong>A2-B1</strong>
              </div>
            </div>
          </div>

          <div className="hero-panel">
            <div className="panel-top">
              <span className="panel-chip">Travel English</span>
              <span className="panel-small">Airport mood</span>
            </div>

            <div className="runway"></div>

            <div className="panel-list">
              <div className="panel-item">
                <span>Airport check-in</span>
                <span className="dot"></span>
              </div>
              <div className="panel-item">
                <span>Hotel help</span>
                <span className="dot"></span>
              </div>
              <div className="panel-item">
                <span>Cafe phrases</span>
                <span className="dot"></span>
              </div>
              <div className="panel-item">
                <span>Emergency English</span>
                <span className="dot"></span>
              </div>
            </div>

            <div className="panel-bottom">
              <div className="panel-label">Итог курса</div>
              <div className="panel-title">Уверенность в поездках</div>
              <p>
                Реальные сценарии общения, разговорная практика и английский,
                который пригодится уже в следующем путешествии.
              </p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <div className="eyebrow">Для кого курс</div>
            <h2>Две возрастные группы с комфортным темпом</h2>
            <p>
              Программа выстроена так, чтобы ребенок не просто учил слова, а
              действительно понимал, что говорить в поездке и как реагировать в
              типичных ситуациях.
            </p>
          </div>

          <div className="grid-two">
            <div className="info-card card">
              <div className="icon-box">4-5</div>
              <div>
                <div className="info-label">Первая группа</div>
                <h3>4-5 класс</h3>
              </div>
            </div>
            <div className="info-card card">
              <div className="icon-box">6-8</div>
              <div>
                <div className="info-label">Вторая группа</div>
                <h3>6-8 класс</h3>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="program">
          <div className="section-head">
            <div className="eyebrow">Программа курса</div>
            <h2>Сценарии, которые реально встречаются в поездках</h2>
            <p>
              Каждый модуль - это понятная жизненная ситуация: от прохождения
              аэропорта до общения в кафе, от просьбы о помощи до знакомства с
              новыми людьми.
            </p>
          </div>

          <div className="program-grid">
            {program.map((item) => (
              <article className="program-card card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <div className="result-box">{item.result}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section split-layout">
          <div className="card">
            <div className="section-head compact">
              <div className="eyebrow">Почему курс особенный</div>
              <h2>Не сухая теория, а живой английский для поездок</h2>
            </div>

            <div className="list-box">
              {features.map((item) => (
                <div className="list-item" key={item}>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="side-stack">
            <div className="card">
              <div className="section-head compact">
                <div className="eyebrow">Что потребуется</div>
                <h2>Техника и связь</h2>
              </div>

              <div className="list-box">
                {requirements.map((item) => (
                  <div className="list-item" key={item}>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="card accent-card">
              <div className="section-head compact">
                <div className="eyebrow">Расписание</div>
                <h2>Когда проходят занятия</h2>
              </div>

              <div className="list-box">
                {schedule.map((item) => (
                  <div className="list-item" key={item}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section card price-block">
          <div>
            <div className="section-head compact">
              <div className="eyebrow">Стоимость</div>
              <h2>Форматы оплаты</h2>
            </div>

            <div className="price-card main-price">
              <div className="price-label">Полный курс</div>
              <div className="price-value">12 000 руб</div>
              <p>10 уроков с разговорной практикой для путешествий.</p>
            </div>

            <div className="price-card secondary-price">
              <div className="price-label">Абонемент</div>
              <div className="price-value small">1 300 руб / урок</div>
            </div>
          </div>

          <div>
            <div className="section-head compact">
              <div className="eyebrow">Набор открыт</div>
              <h2>Места ограничены</h2>
            </div>

            <div className="open-box">
              <p>
                Группы маленькие - максимум 6 детей, чтобы каждый получил
                внимание.
              </p>
              <p>
                Запишитесь сейчас, и следующее путешествие станет первым, где
                ваш ребенок заговорит по-английски без страха.
              </p>
            </div>

            <div className="tags">
              <span>Живые ситуации</span>
              <span>Маленькие группы</span>
              <span>Комфортный темп</span>
              <span>Практика без перегруза</span>
            </div>
          </div>
        </section>

        <section className="section card cta-section" id="signup">
          <div>
            <div className="eyebrow">Финальный шаг</div>
            <h2>Готовы записать ребенка на курс?</h2>
            <p>
              Начните с курса, который дает не абстрактный английский, а
              понятную речь для аэропорта, отеля, кафе, улицы и реальных
              ситуаций в путешествии.
            </p>
          </div>

          <a
            className="button button-primary big-button"
            href="mailto:hello@example.com?subject=Запись на курс Английский для путешествий"
          >
            Записаться на курс
          </a>
        </section>
      </main>
    </div>
  );
}