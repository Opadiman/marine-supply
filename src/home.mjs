export function homePage({config,messages,tg,picture,categories,brands}) {
 const brandBand=`<section class="brands" aria-labelledby="brands-title"><div class="container brands-heading"><h2 id="brands-title">Работаем с оборудованием этих марок</h2></div><div class="brand-marquee" data-marquee tabindex="0" role="region" aria-label="Движущаяся лента производителей"><div class="brand-track">${[false,true].map(duplicate=>`<div class="brand-group"${duplicate?' aria-hidden="true"':''}>${brands.map(brand=>`<span>${brand}</span>`).join('')}</div>`).join('')}</div></div></section>`;
 return `<main id="main">
 <section class="hero hero-jobs">
  <div class="hero-photo" data-slot="hero" data-alt="Морское судно">${picture('hero-v2','Атмосферная иллюстрация морского судна, созданная ИИ',false)}</div>
  <div class="container hero-content"><div class="hero-copy">
   <h1>Новые оригинальные<br>компоненты<br>для вашего судна</h1>
   <p>Двигатели, запчасти и оборудование от производителей и авторизованных дистрибьюторов. С документами и гарантией.</p>
   <div class="hero-actions">${tg('Запросить предложение',{message:messages.quote,section:'hero',placement:'hero'})}<a class="button button-quiet" href="#equipment">Что поставляем</a></div>
  </div></div><div class="hero-caption"><span>От подбора до доставки на судно</span></div>
 </section>
 <section class="equipment section" id="equipment"><div class="container">
  <div class="section-heading"><h2>Что поставим<br>на судно</h2><p>Одна деталь для ремонта или перечень оборудования для строительства. Работаем с европейскими и китайскими производителями.</p></div>
  <div class="product-grid offer-grid">${categories.map(c=>`<article class="product product-photo"><div class="product-image">${picture(c.image,c.alt)}</div><div class="product-content"><h3>${c.title}</h3><p class="product-measure">${c.measure}</p><p>${c.short}</p></div></article>`).join('')}</div>
 </div></section>
 ${brandBand}
 <section class="original section" id="original"><div class="container">
  <div class="section-heading"><h2>Новая деталь.<br>Подтверждённое происхождение.</h2><p>Чтобы при ремонте получить именно новое оригинальное изделие, закупаем его по прямым контрактам с производителями и авторизованными дистрибьюторами.</p></div>
  <div class="assurance-layout"><div class="assurance-main"><h3>Гарантия на запчасти</h3><p class="warranty-value">6–12 <span>месяцев</span></p><p>На двигатели действует заводская гарантия.</p></div><dl class="assurance-register"><div><dt>Происхождение</dt><dd>Сертификаты происхождения и соответствия</dd></div><div><dt>Документы</dt><dd>Договор, счёт, накладная и ГТД</dd></div><div><dt>Состояние</dt><dd>Новые оригинальные двигатели и компоненты</dd></div></dl></div>
  <p class="small-option">Дополнительно доступна программа заводского восстановления Remanufactured.</p>
 </div></section>
 <section class="project section project-jobs" id="solutions"><div class="container project-inner">
  <div class="project-copy"><h2>Укомплектовать судно.<br>У одного поставщика.</h2><p>Собираем комплектацию практически с нуля, за исключением корпуса. Вы передаёте спецификацию, мы объединяем закупку оборудования и доставку.</p>
   <div class="project-stats"><div><strong>8</strong><span>краболовных судов<br>участие в комплектации</span></div><div><strong>≈70%</strong><span>оборудования и комплектующих<br>в этих проектах</span></div></div>
   <p class="project-date">Судно «Ламут». Спуск на воду<br><time datetime="2026-09-18">18 сентября 2026 года</time></p>
  </div>
  <figure class="video-frame" id="lamut"><video controls playsinline preload="none" poster="/assets/lamut-poster.webp" data-src="/assets/lamut.mp4" aria-label="Спуск судна Ламут 18 сентября 2026 года"><track kind="captions" src="/assets/lamut.vtt" srclang="ru" label="Описание звуков"></video><figcaption>Реальная запись спуска «Ламута», 31 секунда.</figcaption><noscript><a href="/assets/lamut.mp4">Смотреть видеозапись</a></noscript></figure>
 </div></section>
 <section class="delivery section repair-jobs" id="delivery"><div class="container">
  <div class="section-heading"><h2>Нужна запчасть,<br>чтобы судно вышло в рейс</h2><p>Для планового обслуживания и внепланового ремонта. Ходовые позиции держим на собственном складе, остальные заказываем с завода.</p></div>
  <div class="lead-times"><div><h3>Из складского запаса</h3><p><strong>от 7</strong> рабочих дней</p></div><div><h3>Под заказ с завода</h3><p><strong>4–8</strong> недель</p></div></div>
  <div class="repair-pick"><h3>Деталь для зарубежной установки</h3><p>Подбираем для Cummins, Caterpillar, MAN, Scania, Schottel и Atlas Copco. Пришлите каталожный номер, чертёж или фото. Проверим совместимость, доступность и возможность поставки без замены всей установки.</p></div>
  <p class="delivery-route">Доставка по России и СНГ, в порт или на склад заказчика. Срок и маршрут фиксируем в предложении.</p>
 </div></section>
 <section class="company section procurement" id="company"><div class="container">
  <div class="section-heading"><h2>Закупка за рубежом.<br>Доставка под ключ.</h2><p>Офисы и команды во Владивостоке и Китае: технические консультации, переговоры с производителями и логистика.</p></div>
  <div class="procurement-flow"><article><h3>Технический подбор</h3><p>Разбираем спецификацию, модель оборудования и комплектность.</p></article><article><h3>Прямая закупка</h3><p>Работаем с производителями и авторизованными дистрибьюторами.</p></article><article><h3>Поставка с документами</h3><p>Доставляем от завода до порта или склада. Передаём полный комплект сопроводительных документов.</p></article></div>
  <dl class="payment-line"><div><dt>Оплата</dt><dd>Безналичный расчёт</dd></div><div><dt>Предоплата</dt><dd>50–100%</dd></div><div><dt>Постоянным партнёрам</dt><dd>Индивидуальные условия</dd></div></dl>
 </div></section>
 <section class="certificate section" id="certificate"><div class="container certificate-layout certificate-simple">
  <h2>Сертификат NINGDONG / CSI Power</h2>
  <figure class="certificate-document"><a href="/assets/csi-certificate-public.webp" data-certificate-zoom aria-label="Увеличить документ: сертификат авторизованного дистрибьютора"><img src="/assets/csi-certificate-preview.webp" width="700" height="990" loading="lazy" alt="Сертификат Ningbo C.S.I. Diesel Engine Co., Ltd. на имя Олега Тимофеева, паспортные данные удалены"><span class="zoom-label">Увеличить документ</span></a></figure>
  <a class="document-link" href="/assets/csi-certificate-public.pdf" target="_blank" rel="noopener noreferrer">Открыть публичную копию PDF</a>
 </div></section>
 <section class="request section" id="request"><div class="container request-inner"><h2>Пришлите номер детали<br>или спецификацию</h2><div><p>Подберём оригинальное оборудование, рассчитаем стоимость и сроки поставки. Фото, чертежи и перечни можно отправить прямо в Telegram.</p>${tg('Отправить спецификацию',{message:messages.quote,section:'request',placement:'final'})}</div></div></section>
 </main>
 <dialog class="certificate-dialog" aria-labelledby="certificate-dialog-title"><div class="dialog-toolbar"><h2 id="certificate-dialog-title">Сертификат CSI Power</h2><button type="button" data-certificate-close aria-label="Закрыть сертификат">Закрыть</button></div><div class="dialog-image"><img src="/assets/csi-certificate-public.webp" width="1785" height="2526" alt="Увеличенная публичная копия сертификата без паспортных данных"></div></dialog>`;
}
