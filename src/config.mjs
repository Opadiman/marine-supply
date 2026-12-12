export const config = {
  name: 'ТТК Гермес',
  legalName: 'ООО «ТТК Гермес»',
  telegram: 'https://t.me/AlexB4375',
  telegramLabel: '@AlexB4375',
  phone: '+7 914 792-62-97',
  phoneLink: '+79147926297',
  email: 'hermes_dv@mail.ru',
  inn: '2536293610',
  kpp: '253601001',
  ogrn: '1162536061027',
  address: '690002, г. Владивосток, Океанский проспект 123, кв. 75',
  director: 'Бобер Александр Николаевич',
  siteUrl: process.env.SITE_URL || 'https://marine-supply-blueprint-4375.opadimasik.chatgpt.site',
  // Show documentary footage only in the private demonstration until publication rights are confirmed.
  showVideo: process.env.SHOW_PROJECT_VIDEO !== 'false',
  indexable: process.env.INDEXABLE === 'true',
};
export const messages = {
  quote: 'Здравствуйте! Хотел бы отправить спецификацию оборудования для подготовки коммерческого предложения.',
  supply: 'Здравствуйте! Хотел бы обсудить поставку судового оборудования и уточнить сроки.',
  consultation: 'Здравствуйте! Нужна консультация по подбору судового оборудования.',
  construction: 'Здравствуйте! Нужна комплектация строящегося судна по проектной спецификации.',
  planned: 'Здравствуйте! Нужны запчасти и расходные материалы для планового ремонта судна.',
  urgent: 'Здравствуйте! Требуется запчасть для внепланового ремонта. Хотел бы проверить наличие и сроки поставки.',
};
export function telegramUrl(message = messages.supply) {
  const url = new URL(config.telegram);
  url.searchParams.set('text', message);
  return url.href;
}
