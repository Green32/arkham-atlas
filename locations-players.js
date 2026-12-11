const locations = [
  {
    "name": "Отель «Борден Армс»",
    "english": "Borden Arms Hotel",
    "category": "Проживание, отели и пансионы",
    "district": "Нортсайд",
    "address": "488 W High Lane",
    "square": "C-2"
  },
  {
    "name": "Апартаменты «Челси-Хаус»",
    "english": "Chelsea House Apartments",
    "category": "Проживание, отели и пансионы",
    "district": "Торговый район",
    "address": "267 E Church Street",
    "square": "E-5"
  },
  {
    "name": "Жилые апартаменты Кларка",
    "english": "Clark’s Residential Accommodations",
    "category": "Проживание, отели и пансионы",
    "district": "Аптаун",
    "address": "276 W Saltonstall Street",
    "square": "G-3"
  },
  {
    "name": "Пансион Домбровски",
    "english": "Dombrowski’s Boarding House",
    "category": "Проживание, отели и пансионы",
    "district": "Френч-Хилл",
    "address": "197 E Pickman Street",
    "square": "G-4"
  },
  {
    "name": "Пансион Фолджера",
    "english": "Folger’s Boarding House",
    "category": "Проживание, отели и пансионы",
    "district": "Нортсайд",
    "address": "719 Jenkin Street",
    "square": "B-3"
  },
  {
    "name": "«Франклин-Плейс»",
    "english": "Franklin Place, The",
    "category": "Проживание, отели и пансионы",
    "district": "Аптаун",
    "address": "587 W Pickman Street",
    "square": "G-2"
  },
  {
    "name": "Апартаменты «Гардиан»",
    "english": "Guardian Apartments",
    "category": "Проживание, отели и пансионы",
    "district": "Нортсайд",
    "address": "622 Brown Street",
    "square": "B-3"
  },
  {
    "name": "Пансион Хардинга",
    "english": "Harding Boarding House",
    "category": "Проживание, отели и пансионы",
    "district": "Нортсайд",
    "address": "561 Brown Street",
    "square": "B-3"
  },
  {
    "name": "Отель для женщин «Харриет Ботсфорд»",
    "english": "Harriet Botsford Hotel for Women",
    "category": "Проживание, отели и пансионы",
    "district": "Кампус",
    "address": "122 W Pickman Street",
    "square": "G-4"
  },
  {
    "name": "Отель «Мискатоник»",
    "english": "Hotel Miskatonic",
    "category": "Проживание, отели и пансионы",
    "district": "Кампус",
    "address": "201 W College Street",
    "square": "F-3"
  },
  {
    "name": "Отель «Льюистон-Хаус»",
    "english": "Lewiston House Hotel",
    "category": "Проживание, отели и пансионы",
    "district": "Френч-Хилл",
    "address": "181 E College Street",
    "square": "F-4"
  },
  {
    "name": "Апартаменты «Симпсон»",
    "english": "Simpson Apartments",
    "category": "Проживание, отели и пансионы",
    "district": "Лоуэр-Саутсайд",
    "address": "648 Walnut Street",
    "square": "H-5"
  },
  {
    "name": "Пансион Смита",
    "english": "Smith’s Boarding House",
    "category": "Проживание, отели и пансионы",
    "district": "Френч-Хилл",
    "address": "288 Lich Street",
    "square": "F-5"
  },
  {
    "name": "Пансион Шиманьского",
    "english": "Szymanski’s Boarding House",
    "category": "Проживание, отели и пансионы",
    "district": "Лоуэр-Саутсайд",
    "address": "574 Walnut Street",
    "square": "G-5"
  },
  {
    "name": "Апартаменты «Террейс-Билдинг»",
    "english": "Terrace Building Apartments",
    "category": "Проживание, отели и пансионы",
    "district": "Нортсайд",
    "address": "611 Gedney Street",
    "square": "B-3"
  },
  {
    "name": "Отель «Тилден Армс»",
    "english": "Tilden Arms Hotel",
    "category": "Проживание, отели и пансионы",
    "district": "Нортсайд",
    "address": "179 W Armitage Street",
    "square": "C-3"
  },
  {
    "name": "«Тимблтон Армс»",
    "english": "Timbleton Arms",
    "category": "Проживание, отели и пансионы",
    "district": "Аптаун",
    "address": "111 W Pickman Street",
    "square": "G-4"
  },
  {
    "name": "Апартаменты на Walnut Street",
    "english": "Walnut Street Apartments",
    "category": "Проживание, отели и пансионы",
    "district": "Лоуэр-Саутсайд",
    "address": "22 Curzon Street",
    "square": "G-5"
  },
  {
    "name": "Христианская ассоциация молодых людей (YMCA)",
    "english": "Young Men’s Christian Association (YMCA)",
    "category": "Проживание, отели и пансионы",
    "district": "Френч-Хилл",
    "address": "477 Powder Mill Street",
    "square": "F-6"
  },
  {
    "name": "Христианская ассоциация молодых женщин (YWCA)",
    "english": "Young Women’s Christian Association (YWCA)",
    "category": "Проживание, отели и пансионы",
    "district": "Френч-Хилл",
    "address": "415 S Sentinel Street",
    "square": "G-7"
  },
  {
    "name": "Сеттльмент-хаус «Маяк надежды»",
    "english": "Beacon of Hope Settlement House",
    "category": "Дома ухода",
    "district": "Ривер-Таун",
    "address": "508 E River Street",
    "square": "D-6"
  },
  {
    "name": "Дом ветеранов долины Мискатоник",
    "english": "Miskatonic Valley Veterans’ Home",
    "category": "Дома ухода",
    "district": "Кампус",
    "address": "224 S Boundary Street",
    "square": "F-1"
  },
  {
    "name": "Кладбище Крайстчерч",
    "english": "Christchurch Cemetery",
    "category": "Кладбища",
    "district": "Лоуэр-Саутсайд",
    "address": "Silver Brook Street",
    "square": "I-5"
  },
  {
    "name": "Холм Висельников",
    "english": "Hangman’s Hill",
    "category": "Кладбища",
    "district": "Торговый район",
    "address": "Old Wooded Graveyard",
    "square": "E-1"
  },
  {
    "name": "Старое Аркхемское кладбище",
    "english": "Old Arkham Graveyard",
    "category": "Кладбища",
    "district": "Френч-Хилл",
    "address": "250 E Church Street",
    "square": "F-5"
  },
  {
    "name": "Старое лесное кладбище",
    "english": "Old Wooded Graveyard",
    "category": "Кладбища",
    "district": "Торговый район",
    "address": "Boundary Street",
    "square": "D-1"
  },
  {
    "name": "«Поттерс-Филд»",
    "english": "Potter’s Field",
    "category": "Кладбища",
    "district": "Нортсайд",
    "address": "945 N Garrison Street",
    "square": "A-4"
  },
  {
    "name": "Аркхемская академия для слепых",
    "english": "Arkham Academy for the Blind",
    "category": "Образование",
    "district": "Френч-Хилл",
    "address": "327 S Sentinel Street",
    "square": "F-7"
  },
  {
    "name": "Восточная публичная средняя школа Аркхема",
    "english": "Arkham East Public High School",
    "category": "Образование",
    "district": "Ривер-Таун",
    "address": "550 E Main Street",
    "square": "E-6"
  },
  {
    "name": "Публичная средняя школа Аркхема",
    "english": "Arkham Public High School",
    "category": "Образование",
    "district": "Кампус",
    "address": "665 W Church Street",
    "square": "E-2"
  },
  {
    "name": "Публичная школа Дэниела Шея",
    "english": "Daniel Shay Public School",
    "category": "Образование",
    "district": "Аптаун",
    "address": "602 W High Street",
    "square": "G-2"
  },
  {
    "name": "Публичная школа Эбена С. Дрейпера",
    "english": "Eben S. Draper Public School",
    "category": "Образование",
    "district": "Френч-Хилл",
    "address": "373 S Powder Mill Street",
    "square": "F-5"
  },
  {
    "name": "Публичная школа Холси",
    "english": "Halsey Public School",
    "category": "Образование",
    "district": "Лоуэр-Саутсайд",
    "address": "391 E Miskatonic Avenue",
    "square": "H-5"
  },
  {
    "name": "Начальная школа Хаббарда",
    "english": "Hubbard Grade School",
    "category": "Образование",
    "district": "Торговый район",
    "address": "622 W Church Street",
    "square": "E-2"
  },
  {
    "name": "Публичная школа Дженкина",
    "english": "Jenkin Public School",
    "category": "Образование",
    "district": "Нортсайд",
    "address": "488 W Hyde Street",
    "square": "B-2"
  },
  {
    "name": "Публичная школа Мартина",
    "english": "Martin Public School",
    "category": "Образование",
    "district": "Ист-Таун",
    "address": "511 Noyes Street",
    "square": "B-6"
  },
  {
    "name": "Школа мисс Кристиан для современных женщин",
    "english": "Miss Christian’s School for Modern Women",
    "category": "Образование",
    "district": "Нортсайд",
    "address": "577 Jenkin Street",
    "square": "B-3"
  },
  {
    "name": "Здание публичных школ",
    "english": "Public Schools Building",
    "category": "Образование",
    "district": "Торговый район",
    "address": "601 W Main Street",
    "square": "E-2"
  },
  {
    "name": "Театр «Амхерст»",
    "english": "Amherst Theater",
    "category": "Развлечения",
    "district": "Даунтаун",
    "address": "480 N Garrison Street",
    "square": "C-4"
  },
  {
    "name": "Бильярдная Арта",
    "english": "Art’s Billiards",
    "category": "Развлечения",
    "district": "Даунтаун",
    "address": "139 E Armitage Street",
    "square": "C-4"
  },
  {
    "name": "«Коммершл-Хаус»",
    "english": "Commercial House",
    "category": "Развлечения",
    "district": "Нортсайд",
    "address": "297 W Armitage Street",
    "square": "C-3"
  },
  {
    "name": "Театр «Империал»",
    "english": "Imperial Theater",
    "category": "Развлечения",
    "district": "Френч-Хилл",
    "address": "348 S French Hill Street",
    "square": "G-6"
  },
  {
    "name": "Театр «Мэнли»",
    "english": "Manley Theater",
    "category": "Развлечения",
    "district": "Нортсайд",
    "address": "670 Gedney Street",
    "square": "A-3"
  },
  {
    "name": "«Пенни-аркада»",
    "english": "Penny Arcade",
    "category": "Развлечения",
    "district": "Даунтаун",
    "address": "364 E High Lane",
    "square": "C-4"
  },
  {
    "name": "Музей восковых фигур Сандерса",
    "english": "Sander’s Wax Museum",
    "category": "Развлечения",
    "district": "Нортсайд",
    "address": "443 N Garrison Street",
    "square": "C-4"
  },
  {
    "name": "«Таран-Холл»",
    "english": "Taran Hall",
    "category": "Развлечения",
    "district": "Лоуэр-Саутсайд",
    "address": "434 S Peabody Street",
    "square": "G-5"
  },
  {
    "name": "Кинотеатр «Теленьюс»",
    "english": "Telenews Cinema",
    "category": "Развлечения",
    "district": "Даунтаун",
    "address": "552 N Garrison Street",
    "square": "B-4"
  },
  {
    "name": "Первый банк Аркхема",
    "english": "Arkham First Bank",
    "category": "Финансовые услуги",
    "district": "Даунтаун",
    "address": "150 E Hyde Street",
    "square": "B-4"
  },
  {
    "name": "Аркхемское кредитное агентство",
    "english": "Arkham Loan Agency",
    "category": "Финансовые услуги",
    "district": "Нортсайд",
    "address": "621 N Garrison Street",
    "square": "B-4"
  },
  {
    "name": "Кредитное агентство «Даймонд»",
    "english": "Diamond Credit Agency",
    "category": "Финансовые услуги",
    "district": "Даунтаун",
    "address": "682 Marsh Street",
    "square": "B-4"
  },
  {
    "name": "Федеральное облигационное агентство",
    "english": "Federal Bond Agency",
    "category": "Финансовые услуги",
    "district": "Даунтаун",
    "address": "589½ Marsh Street",
    "square": "B-4"
  },
  {
    "name": "Сберегательный банк долины Мискатоник",
    "english": "Miskatonic Valley Savings Bank",
    "category": "Финансовые услуги",
    "district": "Даунтаун",
    "address": "420 Marsh Street",
    "square": "C-4"
  },
  {
    "name": "Ресторан Антона",
    "english": "Anton’s Restaurant",
    "category": "Еда и напитки, рестораны",
    "district": "Лоуэр-Саутсайд",
    "address": "689 S Powder Mill Street",
    "square": "H-5"
  },
  {
    "name": "Закусочная «Тётя Люси»",
    "english": "Aunt Lucy’s Diner",
    "category": "Еда и напитки, рестораны",
    "district": "Нортсайд",
    "address": "237 W Armitage Street",
    "square": "C-3"
  },
  {
    "name": "Закусочная «Би»",
    "english": "Bee’s Diner",
    "category": "Еда и напитки, рестораны",
    "district": "Даунтаун",
    "address": "332 E Curwen Street",
    "square": "B-5"
  },
  {
    "name": "Кафе «Белл»",
    "english": "Bell Cafe",
    "category": "Еда и напитки, рестораны",
    "district": "Торговый район",
    "address": "132 E Main Street",
    "square": "E-4"
  },
  {
    "name": "Столовая на Church Street",
    "english": "Church Street Cafeteria",
    "category": "Еда и напитки, рестораны",
    "district": "Торговый район",
    "address": "NE Corner of E Church & S Garrison",
    "square": "E-4"
  },
  {
    "name": "Молочная Кобба",
    "english": "Cobbs Creamery",
    "category": "Еда и напитки, рестораны",
    "district": "Френч-Хилл",
    "address": "433 S Garrison Street",
    "square": "F-4"
  },
  {
    "name": "Ресторан Кроуфорда",
    "english": "Crawford’s Restaurant",
    "category": "Еда и напитки, рестораны",
    "district": "Даунтаун",
    "address": "NE Corner of E Armitage & N Garrison",
    "square": "C-4"
  },
  {
    "name": "Магазин мороженого Деннисона",
    "english": "Dennison’s Ice Cream Emporium",
    "category": "Еда и напитки, рестораны",
    "district": "Даунтаун",
    "address": "148 E Armitage Street",
    "square": "C-4"
  },
  {
    "name": "Кафе «Опустевшее шоссе»",
    "english": "Desolate Highway Café",
    "category": "Еда и напитки, рестораны",
    "district": "Нортсайд",
    "address": "387 W Armitage Street",
    "square": "C-2"
  },
  {
    "name": "«Феннерс-Роудхаус»",
    "english": "Fenner’s Roadhouse",
    "category": "Еда и напитки, рестораны",
    "district": "Окрестности",
    "address": "Newburyport Road",
    "square": "Outskirts"
  },
  {
    "name": "Первый национальный продуктовый магазин",
    "english": "First National Grocery Store",
    "category": "Еда и напитки, рестораны",
    "district": "Даунтаун",
    "address": "422 N Garrison Street",
    "square": "C-4"
  },
  {
    "name": "Закусочная «Флитвуд»",
    "english": "Fleetwood Diner",
    "category": "Еда и напитки, рестораны",
    "district": "Даунтаун",
    "address": "715 Dyer Street",
    "square": "A-5"
  },
  {
    "name": "Закусочная «Графтон»",
    "english": "Grafton Diner",
    "category": "Еда и напитки, рестораны",
    "district": "Нортсайд",
    "address": "106 W High Lane",
    "square": "C-4"
  },
  {
    "name": "«Итальянский клуб»",
    "english": "Italian Club, The",
    "category": "Еда и напитки, рестораны",
    "district": "Лоуэр-Саутсайд",
    "address": "620 S French Hill Street",
    "square": "H-6"
  },
  {
    "name": "Закусочная-тележка Моргана",
    "english": "Morgan’s Lunch Cart",
    "category": "Еда и напитки, рестораны",
    "district": "Торговый район",
    "address": "SE Corner of E Church & S Peabody",
    "square": "E-5"
  },
  {
    "name": "Рынок Нортсайда",
    "english": "Northside Market",
    "category": "Еда и напитки, рестораны",
    "district": "Даунтаун",
    "address": "467 Marsh Street",
    "square": "C-4"
  },
  {
    "name": "Кафе «Плезант»",
    "english": "Pleasant Café",
    "category": "Еда и напитки, рестораны",
    "district": "Кампус",
    "address": "265 W College Street",
    "square": "F-3"
  },
  {
    "name": "Закусочная Солта",
    "english": "Salt’s Diner",
    "category": "Еда и напитки, рестораны",
    "district": "Лоуэр-Саутсайд",
    "address": "207 E Saltonstall Street",
    "square": "H-4"
  },
  {
    "name": "Университетский спа-салон",
    "english": "University Spa",
    "category": "Еда и напитки, рестораны",
    "district": "Френч-Хилл",
    "address": "311 S Garrison Street",
    "square": "F-4"
  },
  {
    "name": "Похоронное бюро Элеазара",
    "english": "Eleazar’s Funeral Home",
    "category": "Похоронные бюро",
    "district": "Лоуэр-Саутсайд",
    "address": "549 S French Hill Street",
    "square": "G-6"
  },
  {
    "name": "Похоронный зал Мелера",
    "english": "Mehler’s Funeral Parlor",
    "category": "Похоронные бюро",
    "district": "Френч-Хилл",
    "address": "171 Lich Street",
    "square": "F-4"
  },
  {
    "name": "Похоронный зал «Морнингсайд»",
    "english": "Morningside Funeral Parlor",
    "category": "Похоронные бюро",
    "district": "Лоуэр-Саутсайд",
    "address": "503 S Sentinel Street",
    "square": "H-6"
  },
  {
    "name": "Морг Уайтчепел",
    "english": "Whitechapel Mortuary",
    "category": "Похоронные бюро",
    "district": "Кампус",
    "address": "581 W Church Street",
    "square": "F-2"
  },
  {
    "name": "Лазарет кампуса",
    "english": "Campus Infirmary",
    "category": "Медицинская практика и услуги",
    "district": "Кампус",
    "address": "Miskatonic Campus",
    "square": "E-3"
  },
  {
    "name": "Доктор Аллен Тёрнер",
    "english": "Dr. Allen Turner",
    "category": "Медицинская практика и услуги",
    "district": "Нортсайд",
    "address": "350 W Armitage Street",
    "square": "C-3"
  },
  {
    "name": "Доктор Эфраим Спрэг",
    "english": "Dr. Ephraim Sprague",
    "category": "Медицинская практика и услуги",
    "district": "Нортсайд",
    "address": "350 W Armitage Street",
    "square": "C-3"
  },
  {
    "name": "Доктор Г. Синдервальд, реконструктивный хирург",
    "english": "Dr. G. Sinderwald, Recon. Surgeon",
    "category": "Медицинская практика и услуги",
    "district": "Даунтаун",
    "address": "689 Marsh Street",
    "square": "B-4"
  },
  {
    "name": "Доктор Гилрой Р. Фельдман, стоматолог",
    "english": "Dr. Gilroy R. Feldman, Dentist",
    "category": "Медицинская практика и услуги",
    "district": "Нортсайд",
    "address": "350 W Armitage Street",
    "square": "C-3"
  },
  {
    "name": "Доктор Хартвелл Мортон",
    "english": "Dr. Hartwell Morton",
    "category": "Медицинская практика и услуги",
    "district": "Аптаун",
    "address": "507 W Miskatonic Avenue",
    "square": "H-2"
  },
  {
    "name": "Доктор Генрих Т. Мюлиг, психиатр",
    "english": "Dr. Heinrich T. Muelhig, Psychiatrist",
    "category": "Медицинская практика и услуги",
    "district": "Даунтаун",
    "address": "197 E Curwin Street",
    "square": "A-4"
  },
  {
    "name": "Доктор Хортон Уилсон",
    "english": "Dr. Horton Wilson",
    "category": "Медицинская практика и услуги",
    "district": "Аптаун",
    "address": "522 W Saltonstall Street",
    "square": "H-2"
  },
  {
    "name": "Психиатрический дом Гордона",
    "english": "Gordon Psychiatric Home",
    "category": "Медицинская практика и услуги",
    "district": "Лоуэр-Саутсайд",
    "address": "107 E High Street",
    "square": "G-4"
  },
  {
    "name": "Психиатрическая больница Пикеринга",
    "english": "Pickering Psychopathic Hospital",
    "category": "Медицинская практика и услуги",
    "district": "Даунтаун",
    "address": "225 E Derby Street",
    "square": "A-5"
  },
  {
    "name": "Учебная больница Святой Марии",
    "english": "St. Mary’s Teaching Hospital",
    "category": "Медицинская практика и услуги",
    "district": "Кампус",
    "address": "Miskatonic Campus",
    "square": "F-2"
  },
  {
    "name": "Уайтчепелский дом ухода",
    "english": "Whitechapel Nursing Home",
    "category": "Медицинская практика и услуги",
    "district": "Аптаун",
    "address": "602 W Saltonstall Street",
    "square": "H-2"
  },
  {
    "name": "Поместье Чекли",
    "english": "Checkley Manor",
    "category": "Разное",
    "district": "Ист-Таун",
    "address": "633 Noyes Street",
    "square": "A-6"
  },
  {
    "name": "Стройплощадка",
    "english": "Construction Site",
    "category": "Разное",
    "district": "Нортсайд",
    "address": "570 N West Street",
    "square": "B-2"
  },
  {
    "name": "Площадка сноса",
    "english": "Demolition Site",
    "category": "Разное",
    "district": "Даунтаун",
    "address": "NW Corner of E Armitage & Marsh",
    "square": "C-4"
  },
  {
    "name": "«Доки»",
    "english": "Docks, The",
    "category": "Разное",
    "district": "Торговый район",
    "address": "Merchant District",
    "square": "D-3"
  },
  {
    "name": "Кирпичный завод Данэма",
    "english": "Dunham’s Brickyard",
    "category": "Разное",
    "district": "Ривер-Таун",
    "address": "700 E River Street",
    "square": "D-7"
  },
  {
    "name": "Благотворительный дом Элинор Пибоди",
    "english": "Eleanor Peabody Charity Home",
    "category": "Разное",
    "district": "Ривер-Таун",
    "address": "173 N Powder Mill Street",
    "square": "E-5"
  },
  {
    "name": "Свалка",
    "english": "Hiram the Junkman",
    "category": "Разное",
    "district": "Ривер-Таун",
    "address": "211 N East Street",
    "square": "D-7"
  },
  {
    "name": "Проход Орна",
    "english": "Orne’s Gangway",
    "category": "Разное",
    "district": "Френч-Хилл",
    "address": "S French Hill Street",
    "square": "G-6"
  },
  {
    "name": "«Берег»",
    "english": "Shore, The",
    "category": "Разное",
    "district": "Ривер-Таун",
    "address": "E River Street",
    "square": "D-6"
  },
  {
    "name": "Доходный дом",
    "english": "Tenement",
    "category": "Разное",
    "district": "Лоуэр-Саутсайд",
    "address": "615 S French Hill Street",
    "square": "H-6"
  },
  {
    "name": "Непосещаемый остров",
    "english": "Unvisited Island",
    "category": "Разное",
    "district": "Торговый район",
    "address": "Miskatonic River",
    "square": "D-2"
  },
  {
    "name": "Склады и причалы, восточные",
    "english": "Warehouses & Wharves, Easterly",
    "category": "Разное",
    "district": "Торговый район",
    "address": "North of E River Street",
    "square": "D-5"
  },
  {
    "name": "Склады, коммерческие",
    "english": "Warehouses, Commercial",
    "category": "Разное",
    "district": "Торговый район",
    "address": "Merchant District",
    "square": "E-3"
  },
  {
    "name": "Склады, старые",
    "english": "Warehouses, Old",
    "category": "Разное",
    "district": "Торговый район",
    "address": "Merchant District",
    "square": "E-4"
  },
  {
    "name": "Arkham Advertiser",
    "english": "Arkham Advertiser",
    "category": "Газеты",
    "district": "Нортсайд",
    "address": "389 W Armitage Street",
    "square": "C-2"
  },
  {
    "name": "Arkham Gazette",
    "english": "Arkham Gazette",
    "category": "Газеты",
    "district": "Нортсайд",
    "address": "350 W Hyde Street",
    "square": "B-3"
  },
  {
    "name": "Школа танцев Ивана Толедо",
    "english": "Ivan Toledo School of Dance",
    "category": "Бытовые услуги",
    "district": "Торговый район",
    "address": "333 W Main Street",
    "square": "E-3"
  },
  {
    "name": "Парикмахерская",
    "english": "Barbershop",
    "category": "Бытовые услуги",
    "district": "Ривер-Таун",
    "address": "403 E Church Street",
    "square": "E-5"
  },
  {
    "name": "Парикмахерская колледжа",
    "english": "College Barbershop",
    "category": "Бытовые услуги",
    "district": "Френч-Хилл",
    "address": "259½ S Garrison Street",
    "square": "F-4"
  },
  {
    "name": "Прачечная Кинан",
    "english": "Keenan’s Laundry",
    "category": "Бытовые услуги",
    "district": "Френч-Хилл",
    "address": "152 E College Street",
    "square": "F-4"
  },
  {
    "name": "Салон красоты «Мэй» для женщин",
    "english": "May Ladies Beauty Salon",
    "category": "Бытовые услуги",
    "district": "Аптаун",
    "address": "122 W High Street",
    "square": "G-4"
  },
  {
    "name": "Школа мисс Кристиан для современных женщин",
    "english": "Miss Christian’s School for Modern Women",
    "category": "Бытовые услуги",
    "district": "Нортсайд",
    "address": "577 Jenkin Street",
    "square": "B-3"
  },
  {
    "name": "Салон красоты мисс Дженни",
    "english": "Miss Jenny’s Beauty Parlor",
    "category": "Бытовые услуги",
    "district": "Торговый район",
    "address": "288 W Church Street",
    "square": "E-3"
  },
  {
    "name": "Тату-салон «Безболезненно»",
    "english": "Painless Tattoos",
    "category": "Бытовые услуги",
    "district": "Даунтаун",
    "address": "443 Fish Street",
    "square": "C-5"
  },
  {
    "name": "Парикмахерская Петруччи",
    "english": "Petrucci’s Barbershop",
    "category": "Бытовые услуги",
    "district": "Лоуэр-Саутсайд",
    "address": "708 S French Hill Street",
    "square": "H-6"
  },
  {
    "name": "Школа позитивного мышления",
    "english": "School of Positive Thinking",
    "category": "Бытовые услуги",
    "district": "Френч-Хилл",
    "address": "297 E College Street",
    "square": "F-5"
  },
  {
    "name": "Баня Саутсайда",
    "english": "Southside Bathhouse",
    "category": "Бытовые услуги",
    "district": "Френч-Хилл",
    "address": "209 S Peabody Avenue",
    "square": "F-5"
  },
  {
    "name": "Спортзал Саутсайда",
    "english": "Southside Gym",
    "category": "Бытовые услуги",
    "district": "Френч-Хилл",
    "address": "348 S Sentinel Street",
    "square": "F-6"
  },
  {
    "name": "Прачечная Аптауна",
    "english": "Uptown Laundry",
    "category": "Бытовые услуги",
    "district": "Нортсайд",
    "address": "565 Gedney Street",
    "square": "B-3"
  },
  {
    "name": "Служба вырезок «По всему миру»",
    "english": "Worldwide Clipping Service",
    "category": "Бытовые услуги",
    "district": "Нортсайд",
    "address": "520-B Jenkin Street",
    "square": "C-3"
  },
  {
    "name": "Конгрегациональная церковь Аркхема",
    "english": "Arkham Reserved Congregational Church",
    "category": "Религиозные организации",
    "district": "Аптаун",
    "address": "651 W Washington Street",
    "square": "I-2"
  },
  {
    "name": "Методистско-епископальная церковь Эсбери",
    "english": "Asbury Methodist-Episcopal Church",
    "category": "Религиозные организации",
    "district": "Даунтаун",
    "address": "641 Marsh Street",
    "square": "B-4"
  },
  {
    "name": "Церковь Бэйфрайера",
    "english": "Bayfriar’s Church",
    "category": "Религиозные организации",
    "district": "Френч-Хилл",
    "address": "540 E Church Street",
    "square": "E-6"
  },
  {
    "name": "Епископальная церковь Крайстчерч",
    "english": "Christchurch Episcopal",
    "category": "Религиозные организации",
    "district": "Торговый район",
    "address": "150 S Parsonage Street",
    "square": "E-4"
  },
  {
    "name": "Восточная церковь",
    "english": "East Church, The",
    "category": "Религиозные организации",
    "district": "Ривер-Таун",
    "address": "444 E Main Street",
    "square": "E-5"
  },
  {
    "name": "Первая баптистская церковь Аркхема",
    "english": "First Baptist Church of Arkham",
    "category": "Религиозные организации",
    "district": "Френч-Хилл",
    "address": "214 Lich Street",
    "square": "F-5"
  },
  {
    "name": "Первая пресвитерианская церковь",
    "english": "First Presbyterian Church",
    "category": "Религиозные организации",
    "district": "Аптаун",
    "address": "651 W Saltonstall Street",
    "square": "H-2"
  },
  {
    "name": "Первая унитарианская церковь Аркхема",
    "english": "First Unitarian Church of Arkham",
    "category": "Религиозные организации",
    "district": "Ист-Таун",
    "address": "656 Federal Street",
    "square": "B-6"
  },
  {
    "name": "Церковь Пресвятого Сердца",
    "english": "Our Lady of the Sacred Heart Church",
    "category": "Религиозные организации",
    "district": "Лоуэр-Саутсайд",
    "address": "554 S French Hill Street",
    "square": "G-6"
  },
  {
    "name": "Католическая церковь Святого Михаила",
    "english": "St. Michael’s Catholic Church",
    "category": "Религиозные организации",
    "district": "Френч-Хилл",
    "address": "432 Lich Street",
    "square": "F-5"
  },
  {
    "name": "Католическая церковь Святого Станислава",
    "english": "St. Stanislaus Catholic Church",
    "category": "Религиозные организации",
    "district": "Лоуэр-Саутсайд",
    "address": "522 Walnut Street",
    "square": "G-5"
  },
  {
    "name": "Баптистская церковь «Храм»",
    "english": "Temple Baptist Church",
    "category": "Религиозные организации",
    "district": "Ист-Таун",
    "address": "571 Halsey Street",
    "square": "B-7"
  },
  {
    "name": "Храм Надежды",
    "english": "Temple of Hope",
    "category": "Религиозные организации",
    "district": "Френч-Хилл",
    "address": "142 E College Street",
    "square": "F-4"
  },
  {
    "name": "Западная церковь",
    "english": "West Church",
    "category": "Религиозные организации",
    "district": "Торговый район",
    "address": "561 W Main Street",
    "square": "E-2"
  },
  {
    "name": "Сигнализация и сейфы «Эйс»",
    "english": "Ace Alarms & Lock-Safes",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "433 W Main Street",
    "square": "E-3"
  },
  {
    "name": "Лесной склад Адамса",
    "english": "Adams Lumber Yard",
    "category": "Розничная торговля",
    "district": "Даунтаун",
    "address": "315 E Water Street",
    "square": "D-5"
  },
  {
    "name": "Цветочный магазин Альмена",
    "english": "Almen’s Flowers",
    "category": "Розничная торговля",
    "district": "Френч-Хилл",
    "address": "259 S Garrison Street",
    "square": "F-4"
  },
  {
    "name": "Мебель и ковры Андерсона",
    "english": "Anderson’s Furniture & Carpets",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "353 W Main Street",
    "square": "E-3"
  },
  {
    "name": "Универсальный магазин Аркхема",
    "english": "Arkham General Store",
    "category": "Розничная торговля",
    "district": "Ривер-Таун",
    "address": "421 E Main Street",
    "square": "E-5"
  },
  {
    "name": "Сувенирный магазин Аркхема",
    "english": "Arkham Gift Shop",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "195 E Church Street",
    "square": "E-4"
  },
  {
    "name": "Лодки и наживка Арли",
    "english": "Arley’s Boat & Bait",
    "category": "Розничная торговля",
    "district": "Ривер-Таун",
    "address": "411 E River Street",
    "square": "D-5"
  },
  {
    "name": "Скобяные товары Б. Ф. Джонса",
    "english": "B. F. Jones Hardware",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "244 E Main Street",
    "square": "E-5"
  },
  {
    "name": "Автомобильная площадка Балларда",
    "english": "Ballard’s Auto Lot",
    "category": "Розничная торговля",
    "district": "Даунтаун",
    "address": "453 Marsh Street",
    "square": "C-4"
  },
  {
    "name": "Магазин одежды «Дом выгодных покупок»",
    "english": "Bargain House Clothiers",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "390 E Main Street",
    "square": "E-5"
  },
  {
    "name": "Рынок Бенсона",
    "english": "Benson’s Market",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "276 E Main Street",
    "square": "E-5"
  },
  {
    "name": "Аптека Брайанта",
    "english": "Bryant’s Apothecary",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "135 E Church Street",
    "square": "E-4"
  },
  {
    "name": "Велосипедный магазин Кампуса",
    "english": "Campus Bicycle Shop",
    "category": "Розничная торговля",
    "district": "Френч-Хилл",
    "address": "146 E Church Street",
    "square": "E-4"
  },
  {
    "name": "Ювелирный магазин Каселиуса",
    "english": "Caselius’s Fine Jewelers",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "388½ W Church Street",
    "square": "E-3"
  },
  {
    "name": "Зоомагазин Каннингема",
    "english": "Cunningham’s Pet Shop",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "321 W Main Street",
    "square": "E-3"
  },
  {
    "name": "Диковинки и антиквариат",
    "english": "Curios & Antiques",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "261 W Main Street",
    "square": "E-3"
  },
  {
    "name": "Оружейник Э. Паррингтон",
    "english": "E. Parrington Gunsmith",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "433½ W Main Street",
    "square": "E-3"
  },
  {
    "name": "Ювелир Э. Уэйт",
    "english": "E. Waite Goldsmith",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "478 W Church Street",
    "square": "E-2"
  },
  {
    "name": "Поезда и игрушки F&M",
    "english": "F&M Trains and Toys",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "233 E Church Street",
    "square": "E-5"
  },
  {
    "name": "Художественная галерея",
    "english": "Gallery of Art",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "451 W Main Street",
    "square": "E-2"
  },
  {
    "name": "Канцелярские товары Гилмана",
    "english": "Gilman’s Office Supplies",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "298 W Church Street",
    "square": "E-3"
  },
  {
    "name": "Универмаг Глисона",
    "english": "Gleason’s Department Store",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "338A W Church Street",
    "square": "E-3"
  },
  {
    "name": "Букинистический магазин Хардена",
    "english": "Harden’s Used Books",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "226 E Main Street",
    "square": "E-5"
  },
  {
    "name": "Марки и монеты Хардвика",
    "english": "Hardwicke’s Stamps & Coins",
    "category": "Розничная торговля",
    "district": "Нортсайд",
    "address": "561 Jenkin Street",
    "square": "C-3"
  },
  {
    "name": "Бутик Хэтти",
    "english": "Hattie’s Boutique",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "388 W Church Street",
    "square": "E-3"
  },
  {
    "name": "Пекарня Хогана",
    "english": "Hogan’s Bakery",
    "category": "Розничная торговля",
    "district": "Френч-Хилл",
    "address": "302 S French Hill Street",
    "square": "F-6"
  },
  {
    "name": "Книжный магазин Джейвила",
    "english": "Jaywil’s Book Store",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "224 W Church Street",
    "square": "E-3"
  },
  {
    "name": "Продукты Масса",
    "english": "Masse Groceries",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "SW Corner of W Main & S Garrison",
    "square": "E-4"
  },
  {
    "name": "Часы Маллоя",
    "english": "Malloy’s Timepieces",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "205 W Main Street",
    "square": "E-3"
  },
  {
    "name": "Музыкальный магазин Манелли",
    "english": "Manelli’s Music Store",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "321½ W Main Street",
    "square": "E-3"
  },
  {
    "name": "Театральные товары Марквила",
    "english": "Markwil’s Theatrical Supply",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "148 E Main Street",
    "square": "E-4"
  },
  {
    "name": "Кондитерская Марша",
    "english": "Marsh’s Confectionery",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "172 W Church Street",
    "square": "E-3"
  },
  {
    "name": "Газетный киоск",
    "english": "Newsstand",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "SE Corner of E Main & S Garrison",
    "square": "E-4"
  },
  {
    "name": "Газетный киоск",
    "english": "Newsstand",
    "category": "Розничная торговля",
    "district": "Нортсайд",
    "address": "SW Corner of W Armitage & N Garrison",
    "square": "C-4"
  },
  {
    "name": "Книжный магазин «Нук Эндс»",
    "english": "Nook Ends",
    "category": "Розничная торговля",
    "district": "Кампус",
    "address": "102 W Pickman Street",
    "square": "G-4"
  },
  {
    "name": "Продукты и бакалея О'Салливана",
    "english": "O’Sullivan’s Produce and Grocery",
    "category": "Розничная торговля",
    "district": "Ривер-Таун",
    "address": "505 E Church Street",
    "square": "E-6"
  },
  {
    "name": "Галантерея Пайка",
    "english": "Pike’s Haberdashery",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "338B W Church Street",
    "square": "E-3"
  },
  {
    "name": "Радиоцентр",
    "english": "Radio Center, The",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "205½ W Main Street",
    "square": "E-3"
  },
  {
    "name": "Редкие книги и карты",
    "english": "Rare Books & Maps",
    "category": "Розничная торговля",
    "district": "Нортсайд",
    "address": "588 Gedney Street",
    "square": "B-3"
  },
  {
    "name": "Магазин каталога Sears-Roebuck",
    "english": "Sears-Roebuck Catalog Store",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "168 W Church Street",
    "square": "E-3"
  },
  {
    "name": "Караван Стюарта",
    "english": "Stewart’s Caravan",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "211 E Church Street",
    "square": "E-5"
  },
  {
    "name": "Цветочный магазин «Сикаморы»",
    "english": "Sycamores (Florist)",
    "category": "Розничная торговля",
    "district": "Лоуэр-Саутсайд",
    "address": "808 S French Hill Street",
    "square": "H-6"
  },
  {
    "name": "Пекарня Тарановски",
    "english": "Taranowski’s Bakery",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "135½ E Church Street",
    "square": "E-4"
  },
  {
    "name": "Пекарня Тарановски",
    "english": "Taranowski’s Bakery",
    "category": "Розничная торговля",
    "district": "Нортсайд",
    "address": "511 Brown Street",
    "square": "C-3"
  },
  {
    "name": "Табачный магазин Феннера Эйвери",
    "english": "Tobacconist",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "185 W Main Street",
    "square": "E-3"
  },
  {
    "name": "Безделушки",
    "english": "Unconsidered Trifles",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "240A W Church Street",
    "square": "E-3"
  },
  {
    "name": "Университетский обувной магазин",
    "english": "University Shoe Store",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "268 W Church Street",
    "square": "E-3"
  },
  {
    "name": "Университетский магазин",
    "english": "University Shop",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "224½ W Church Street",
    "square": "E-3"
  },
  {
    "name": "Оптика и модные игрушки Уолтерса",
    "english": "Walters’ Optics and Fancy Toys",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "185½ W Main Street",
    "square": "E-3"
  },
  {
    "name": "Аптека «Веллхелс»",
    "english": "Wellhealth Drugstore",
    "category": "Розничная торговля",
    "district": "Френч-Хилл",
    "address": "SE Corner of E Church and S Garrison",
    "square": "E-4"
  },
  {
    "name": "Магазин Woolworth 5 и 10 центов",
    "english": "Woolworth Co. 5 & 10 Cent Store",
    "category": "Розничная торговля",
    "district": "Торговый район",
    "address": "110 W Church Street",
    "square": "E-4"
  },
  {
    "name": "Дом «Аркхемские пчёлы»",
    "english": "Arkham Bees House",
    "category": "Общества и клубы",
    "district": "Кампус",
    "address": "234 W Pickman Street",
    "square": "G-3"
  },
  {
    "name": "Торговая палата Аркхема",
    "english": "Arkham Chamber of Commerce",
    "category": "Общества и клубы",
    "district": "Нортсайд",
    "address": "520 Gedney Street",
    "square": "C-3"
  },
  {
    "name": "Историческое общество Аркхема",
    "english": "Arkham Historical Society",
    "category": "Общества и клубы",
    "district": "Лоуэр-Саутсайд",
    "address": "531 S Garrison Street",
    "square": "G-4"
  },
  {
    "name": "Дом «Аркхемские черепа»",
    "english": "Arkham Skulls House",
    "category": "Общества и клубы",
    "district": "Аптаун",
    "address": "526 W High Street",
    "square": "G-2"
  },
  {
    "name": "Общество «Око Амары»",
    "english": "Eye of Amara Society",
    "category": "Общества и клубы",
    "district": "Лоуэр-Саутсайд",
    "address": "131 E Saltonstall Street",
    "square": "H-4"
  },
  {
    "name": "Первые леди Аркхема",
    "english": "First Ladies of Arkham",
    "category": "Общества и клубы",
    "district": "Аптаун",
    "address": "432 W Saltonstall Street",
    "square": "H-3"
  },
  {
    "name": "Итальянский клуб",
    "english": "Italian Club, The",
    "category": "Общества и клубы",
    "district": "Лоуэр-Саутсайд",
    "address": "620 S French Hill Street",
    "square": "H-6"
  },
  {
    "name": "Штаб «Марширующих миски»",
    "english": "Marching Miskies Headquarters",
    "category": "Общества и клубы",
    "district": "Кампус",
    "address": "600 Crane Street",
    "square": "F-2"
  },
  {
    "name": "Масонская ложа",
    "english": "Masonic Lodge",
    "category": "Общества и клубы",
    "district": "Нортсайд",
    "address": "436 W Hyde Street",
    "square": "B-2"
  },
  {
    "name": "Мискатоникская спортивная ассоциация",
    "english": "Miskatonic Athletic Association",
    "category": "Общества и клубы",
    "district": "Кампус",
    "address": "602 Crane Street",
    "square": "F-2"
  },
  {
    "name": "Мискатоникский клуб",
    "english": "Miskatonic Club",
    "category": "Общества и клубы",
    "district": "Аптаун",
    "address": "311 W Pickman Street",
    "square": "G-3"
  },
  {
    "name": "Зал мискатоникских актёров",
    "english": "Miskatonic Players’ Hall",
    "category": "Общества и клубы",
    "district": "Кампус",
    "address": "604 Crane Street",
    "square": "F-2"
  },
  {
    "name": "Салон мисс Эндрюс",
    "english": "Miss Andrews’ Social Parlor",
    "category": "Общества и клубы",
    "district": "Лоуэр-Саутсайд",
    "address": "110 E Pickman Street",
    "square": "G-4"
  },
  {
    "name": "Дом Пикеринга",
    "english": "Pickering House, The",
    "category": "Общества и клубы",
    "district": "Ист-Таун",
    "address": "698 Federal Street",
    "square": "A-6"
  },
  {
    "name": "Ротари-клуб",
    "english": "Rotary Club",
    "category": "Общества и клубы",
    "district": "Даунтаун",
    "address": "650 N Garrison Street",
    "square": "B-4"
  },
  {
    "name": "Дом «Сигма Тау Альфа Гамма»",
    "english": "Sigma Tau Alpha Gamma House",
    "category": "Общества и клубы",
    "district": "Кампус",
    "address": "136 W Pickman Street",
    "square": "F-3"
  },
  {
    "name": "Общество защиты животных от жестокого обращения",
    "english": "Society for the Prevention of Cruelty to Animals",
    "category": "Общества и клубы",
    "district": "Кампус",
    "address": "148 W Pickman Street",
    "square": "G-3"
  },
  {
    "name": "Сигнализации и сейфы «Эйс»",
    "english": "Ace Alarms & Lock-Safes",
    "category": "Торговля и производство",
    "district": "Торговый район",
    "address": "433 W Main Street",
    "square": "E-3"
  },
  {
    "name": "Химическое снабжение Андерсона",
    "english": "Anderson’s Chemical Supply",
    "category": "Торговля и производство",
    "district": "Ист-Таун",
    "address": "650 E Armitage Street",
    "square": "C-6"
  },
  {
    "name": "Аркхемская компания тюковальных прессов",
    "english": "Arkham Baler Company",
    "category": "Торговля и производство",
    "district": "Нортсайд",
    "address": "523 W Armitage Street",
    "square": "C-2"
  },
  {
    "name": "Аркхемская молочная",
    "english": "Arkham Dairy",
    "category": "Торговля и производство",
    "district": "Торговый район",
    "address": "559 W River Street",
    "square": "D-2"
  },
  {
    "name": "Аркхемская целлюлозно-бумажная компания",
    "english": "Arkham Pulp & Paper Co.",
    "category": "Торговля и производство",
    "district": "Ривер-Таун",
    "address": "607 E River Street",
    "square": "D-6"
  },
  {
    "name": "Аркхемские камвольные фабрики",
    "english": "Arkham Worsted Mills",
    "category": "Торговля и производство",
    "district": "Ист-Таун",
    "address": "750 E Armitage Street",
    "square": "C-7"
  },
  {
    "name": "Кузница",
    "english": "Blacksmith",
    "category": "Торговля и производство",
    "district": "Ривер-Таун",
    "address": "610 E River Street",
    "square": "D-7"
  },
  {
    "name": "Обувная фабрика братьев",
    "english": "Brother’s Shoe Factory",
    "category": "Торговля и производство",
    "district": "Ривер-Таун",
    "address": "167 N Sentinel Street",
    "square": "D-6"
  },
  {
    "name": "Г. Шмидт, стекольщик",
    "english": "G. Schmidt, Glazier",
    "category": "Торговля и производство",
    "district": "Ривер-Таун",
    "address": "137 N Sentinel Street",
    "square": "E-6"
  },
  {
    "name": "Грегор Вайльдер, стеклодув",
    "english": "Gregor Weilder, Glassblower",
    "category": "Торговля и производство",
    "district": "Ривер-Таун",
    "address": "191 N French Hill Street",
    "square": "D-6"
  },
  {
    "name": "Ледяной склад",
    "english": "Ice House",
    "category": "Торговля и производство",
    "district": "Ист-Таун",
    "address": "600 E Water Street",
    "square": "C-6"
  },
  {
    "name": "Транспортная компания «Счастливый клевер»",
    "english": "Lucky Clover Cartage Co.",
    "category": "Торговля и производство",
    "district": "Торговый район",
    "address": "200 W Main Street",
    "square": "E-3"
  },
  {
    "name": "Снабжение подрядчиков Шихана",
    "english": "Sheehan Contractor Supply",
    "category": "Торговля и производство",
    "district": "Даунтаун",
    "address": "411 Fish Street",
    "square": "C-5"
  },
  {
    "name": "Скотобойня",
    "english": "Slaughterhouse",
    "category": "Торговля и производство",
    "district": "Даунтаун",
    "address": "400 E Water Street",
    "square": "C-5"
  },
  {
    "name": "Аркхемская автобусная линия",
    "english": "Arkham Bus Line",
    "category": "Транспорт",
    "district": "Нортсайд",
    "address": "411 N West Street",
    "square": "C-2"
  },
  {
    "name": "Аркхемская таксомоторная компания",
    "english": "Arkham Cab Co.",
    "category": "Транспорт",
    "district": "Даунтаун",
    "address": "433 N Peabody Avenue",
    "square": "C-5"
  },
  {
    "name": "Аркхемские трамваи",
    "english": "Arkham Trolleys",
    "category": "Транспорт",
    "district": "Даунтаун",
    "address": "405 E Armitage Street",
    "square": "B-5"
  },
  {
    "name": "Железнодорожная станция B&M",
    "english": "B&M Train Station",
    "category": "Транспорт",
    "district": "Нортсайд",
    "address": "298 W High Lane",
    "square": "C-3"
  },
  {
    "name": "Станция техобслуживания Фрэнка",
    "english": "Frank’s Service Station",
    "category": "Транспорт",
    "district": "Торговый район",
    "address": "NW Corner of W Main St. & N Garrison",
    "square": "E-4"
  },
  {
    "name": "Автобусная остановка Иннсмута",
    "english": "Innsmouth Bus Stop",
    "category": "Транспорт",
    "district": "Даунтаун",
    "address": "705 Dyer Street",
    "square": "A-5"
  },
  {
    "name": "Транспортная компания «Счастливый клевер»",
    "english": "Lucky Clover Cartage Co.",
    "category": "Транспорт",
    "district": "Торговый район",
    "address": "200 W Main Street",
    "square": "E-3"
  },
  {
    "name": "Заправка MassGas",
    "english": "MassGas Station",
    "category": "Транспорт",
    "district": "Даунтаун",
    "address": "NW Corner of High Lane & N Peabody",
    "square": "C-5"
  },
  {
    "name": "Железнодорожные объекты",
    "english": "Railroad Properties",
    "category": "Транспорт",
    "district": "Нортсайд",
    "address": "Northside",
    "square": "D-3"
  },
  {
    "name": "Железнодорожные объекты",
    "english": "Railroad Properties",
    "category": "Транспорт",
    "district": "Даунтаун",
    "address": "Downtown",
    "square": "C-5"
  },
  {
    "name": "Трамвайные запасные пути",
    "english": "Trolley Sidings",
    "category": "Транспорт",
    "district": "Даунтаун",
    "address": "Fish Street",
    "square": "C-6"
  },
  {
    "name": "Легкоатлетическая дорожка и поле",
    "english": "Athletics Track and Field",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "501 Crane Street",
    "square": "F-2"
  },
  {
    "name": "Легкоатлетический корпус Экстона",
    "english": "Axton Field House",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "378 S West Street",
    "square": "F-2"
  },
  {
    "name": "Научная пристройка имени Чарльза Тайнера",
    "english": "Charles Tyner Science Annex",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "Miskatonic Campus",
    "square": "F-3"
  },
  {
    "name": "Медицинский колледж",
    "english": "College of Medicine",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "676 W College Street",
    "square": "F-2"
  },
  {
    "name": "Мемориальная колокольня Копли",
    "english": "Copley Memorial Bell Tower",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "Miskatonic Campus",
    "square": "F-3"
  },
  {
    "name": "Дерби-холл",
    "english": "Derby Hall",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "Miskatonic Campus",
    "square": "E-4"
  },
  {
    "name": "Холл Дороти Апман",
    "english": "Dorothy Upman Hall",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "Miskatonic Campus",
    "square": "E-3"
  },
  {
    "name": "Восточное общежитие",
    "english": "East Dormitory",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "Miskatonic Campus",
    "square": "F-3"
  },
  {
    "name": "Холл Эли",
    "english": "Eli Hall",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "309 W College Street",
    "square": "F-3"
  },
  {
    "name": "Холл Джорджа Локсли",
    "english": "George Locksley Hall",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "Miskatonic Campus",
    "square": "E-3"
  },
  {
    "name": "Административное здание Хойта",
    "english": "Hoyt Administration Building",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "333 W College Street",
    "square": "F-3"
  },
  {
    "name": "Холл Джонатана Эдвардса",
    "english": "Jonathan Edwards Hall",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "270 S West Street",
    "square": "F-2"
  },
  {
    "name": "Гараж Мискатоникского университета",
    "english": "Miskatonic University Garage",
    "category": "Университетские здания",
    "district": "Френч-Хилл",
    "address": "334 S Parsonage Street",
    "square": "F-4"
  },
  {
    "name": "Библиотека Орна",
    "english": "Orne Library",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "Miskatonic Campus",
    "square": "F-4"
  },
  {
    "name": "Дом Пакера",
    "english": "Packer House",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "166 W Pickman Street",
    "square": "G-3"
  },
  {
    "name": "Дом президента",
    "english": "President’s House",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "Miskatonic Campus",
    "square": "F-4"
  },
  {
    "name": "Мемориальный холл Роберта Картера",
    "english": "Robert Carter Memorial Hall",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "Miskatonic Campus",
    "square": "F-3"
  },
  {
    "name": "Научный корпус",
    "english": "Science Hall",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "Miskatonic Campus",
    "square": "E-3"
  },
  {
    "name": "Учебная больница Святой Марии",
    "english": "St. Mary’s Teaching Hospital",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "450 S West Street",
    "square": "F-2"
  },
  {
    "name": "Лужайка со статуей",
    "english": "Statue Lawn",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "Miskatonic Campus",
    "square": "E-3"
  },
  {
    "name": "Табуларий",
    "english": "Tabularium, The",
    "category": "Университетские здания",
    "district": "Аптаун",
    "address": "442 W High Street",
    "square": "G-3"
  },
  {
    "name": "Университетский книжный магазин",
    "english": "University Bookstore",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "143 W College Street",
    "square": "F-4"
  },
  {
    "name": "Университетский выставочный музей",
    "english": "University Exhibit Museum",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "687 W College Street",
    "square": "F-3"
  },
  {
    "name": "Университетская прачечная и паросиловая установка",
    "english": "University Laundry & Steam Plant",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "611 W College Street",
    "square": "F-2"
  },
  {
    "name": "Западное общежитие",
    "english": "West Dormitory",
    "category": "Университетские здания",
    "district": "Кампус",
    "address": "Miskatonic Campus",
    "square": "F-3"
  },
  {
    "name": "Типография Аркхема",
    "english": "Arkham Printing",
    "category": "Профессиональные услуги",
    "district": "Ривер-Таун",
    "address": "106 N Powder Mill Street",
    "square": "E-6"
  },
  {
    "name": "Бертран Чемберс, адвокат",
    "english": "Bertrand Chambers, Attorney-At-Law",
    "category": "Профессиональные услуги",
    "district": "Даунтаун",
    "address": "589 Marsh Street",
    "square": "B-4"
  },
  {
    "name": "Переплётная Бундена",
    "english": "Bunden’s Bindery",
    "category": "Профессиональные услуги",
    "district": "Даунтаун",
    "address": "420 N Peabody Avenue",
    "square": "C-5"
  },
  {
    "name": "Слесарь Калеб Маркхэм",
    "english": "Caleb Markham, Locksmith",
    "category": "Профессиональные услуги",
    "district": "Торговый район",
    "address": "206 E Main Street",
    "square": "E-4"
  },
  {
    "name": "Дэниел Аптон, архитектор-консультант",
    "english": "Daniel Upton, Consulting Architect",
    "category": "Профессиональные услуги",
    "district": "Аптаун",
    "address": "662 W Saltonstall Street",
    "square": "H-2"
  },
  {
    "name": "Э. Э. Солтонстолл и партнёры",
    "english": "E. E. Saltonstall & Associates",
    "category": "Профессиональные услуги",
    "district": "Нортсайд",
    "address": "511 Gedney Street",
    "square": "C-3"
  },
  {
    "name": "Эдвин Кэссиди, адвокат",
    "english": "Edwin Cassidy, Attorney-At-Law",
    "category": "Профессиональные услуги",
    "district": "Нортсайд",
    "address": "350 W Armitage Street",
    "square": "C-3"
  },
  {
    "name": "Элайджа-камнерез",
    "english": "Elijah the Stonecutter",
    "category": "Профессиональные услуги",
    "district": "Торговый район",
    "address": "113 S Boundary Street",
    "square": "E-2"
  },
  {
    "name": "Брокеры Гедни и Браун",
    "english": "Gedney & Brown Brokers",
    "category": "Профессиональные услуги",
    "district": "Нортсайд",
    "address": "350 W Armitage Street",
    "square": "C-3"
  },
  {
    "name": "Строительная компания «Счастливая пчела»",
    "english": "Happy Bee Construction Co.",
    "category": "Профессиональные услуги",
    "district": "Даунтаун",
    "address": "412 Fish Street",
    "square": "C-5"
  },
  {
    "name": "Таксидермист Дж. Дж. Эбботт",
    "english": "J. J. Abbott, Taxidermist",
    "category": "Профессиональные услуги",
    "district": "Нортсайд",
    "address": "588 Jenkin Street",
    "square": "B-3"
  },
  {
    "name": "Джедедия Марш и партнёры",
    "english": "Jedediah Marsh & Assoc.",
    "category": "Профессиональные услуги",
    "district": "Нортсайд",
    "address": "621 Gedney Street",
    "square": "B-3"
  },
  {
    "name": "Частный детектив Кеннет Хит",
    "english": "Kenneth Heath, Private Investigator",
    "category": "Профессиональные услуги",
    "district": "Даунтаун",
    "address": "136 E Curwen Street",
    "square": "B-4"
  },
  {
    "name": "Агентство недвижимости «Мэнтон и Мэнтон»",
    "english": "Manton & Manton Real Estate",
    "category": "Профессиональные услуги",
    "district": "Нортсайд",
    "address": "350 W Armitage Street",
    "square": "C-3"
  },
  {
    "name": "Школа бухгалтерского учёта Н. Э.",
    "english": "N. E. School of Bookkeeping",
    "category": "Профессиональные услуги",
    "district": "Френч-Хилл",
    "address": "103 E Pickman Street",
    "square": "G-4"
  },
  {
    "name": "Оптометрист",
    "english": "Optometrist",
    "category": "Профессиональные услуги",
    "district": "Торговый район",
    "address": "237 W Main Street",
    "square": "E-3"
  },
  {
    "name": "Ветеринарная практика Пинтера",
    "english": "Pinter’s Veterinary Practice",
    "category": "Профессиональные услуги",
    "district": "Лоуэр-Саутсайд",
    "address": "184 E Saltonstall Street",
    "square": "H-4"
  },
  {
    "name": "Страховая компания «Стиглейц и сын»",
    "english": "Stigleitz & Son Insurance",
    "category": "Профессиональные услуги",
    "district": "Нортсайд",
    "address": "350 W Armitage Street",
    "square": "C-3"
  },
  {
    "name": "Профессиональное здание «Тауэр»",
    "english": "Tower Professional Building",
    "category": "Профессиональные услуги",
    "district": "Нортсайд",
    "address": "350 W Armitage Street",
    "square": "C-3"
  },
  {
    "name": "Служба вырезок «По всему миру»",
    "english": "Worldwide Clipping Service",
    "category": "Профессиональные услуги",
    "district": "Нортсайд",
    "address": "520-B Jenkin Street",
    "square": "C-3"
  },
  {
    "name": "Полицейский участок Аркхема",
    "english": "Arkham Police Station",
    "category": "Общественные здания",
    "district": "Даунтаун",
    "address": "302 E Armitage Street",
    "square": "C-5"
  },
  {
    "name": "Публичная библиотека Аркхема",
    "english": "Arkham Public Library",
    "category": "Общественные здания",
    "district": "Даунтаун",
    "address": "630 Marsh Street",
    "square": "B-4"
  },
  {
    "name": "Суд и тюрьма",
    "english": "Courthouse & Jail",
    "category": "Общественные здания",
    "district": "Даунтаун",
    "address": "666 N Peabody Avenue",
    "square": "B-5"
  },
  {
    "name": "Площадь Независимости",
    "english": "Independence Square",
    "category": "Общественные здания",
    "district": "Даунтаун",
    "address": "Downtown",
    "square": "B-5"
  },
  {
    "name": "Арсенал Национальной гвардии Массачусетса",
    "english": "Massachusetts Guard Armory",
    "category": "Общественные здания",
    "district": "Даунтаун",
    "address": "560 Marsh Street",
    "square": "B-4"
  },
  {
    "name": "Ратуша",
    "english": "Town Hall",
    "category": "Общественные здания",
    "district": "Даунтаун",
    "address": "551 N Peabody Avenue",
    "square": "B-5"
  },
  {
    "name": "Телефонная компания «Аркхем Белл»",
    "english": "Arkham Bell Telephone",
    "category": "Коммунальные услуги и предприятия",
    "district": "Даунтаун",
    "address": "345 E Armitage Street",
    "square": "C-5"
  },
  {
    "name": "Компания «Аркхем Фьюэл энд Коул»",
    "english": "Arkham Fuel & Coal Co.",
    "category": "Коммунальные услуги и предприятия",
    "district": "Нортсайд",
    "address": "562 High Lane",
    "square": "B-2"
  },
  {
    "name": "Газовая компания Аркхема",
    "english": "Arkham Gas Company",
    "category": "Коммунальные услуги и предприятия",
    "district": "Даунтаун",
    "address": "235 E Armitage Street",
    "square": "C-5"
  },
  {
    "name": "Электрическая и газовая компания «Эдисон»",
    "english": "Edison Electric & Gas",
    "category": "Коммунальные услуги и предприятия",
    "district": "Даунтаун",
    "address": "470 Marsh Street",
    "square": "C-4"
  },
  {
    "name": "Пожарная служба",
    "english": "Fire Department",
    "category": "Коммунальные услуги и предприятия",
    "district": "Даунтаун",
    "address": "418 E Armitage Street",
    "square": "C-5"
  },
  {
    "name": "Трансформаторная станция Френч-Хилла",
    "english": "French Hill Transformer Station",
    "category": "Коммунальные услуги и предприятия",
    "district": "Френч-Хилл",
    "address": "351 S French Hill Street",
    "square": "F-6"
  },
  {
    "name": "Насосная станция и водонапорная башня",
    "english": "Pump House & Water Tower",
    "category": "Коммунальные услуги и предприятия",
    "district": "Нортсайд",
    "address": "560 W Derby Street",
    "square": "A-1"
  },
  {
    "name": "Трансформаторная станция (Нортсайд)",
    "english": "Transformer Station (Northside)",
    "category": "Коммунальные услуги и предприятия",
    "district": "Ист-Таун",
    "address": "606 Whateley Street",
    "square": "B-6"
  },
  {
    "name": "Трансформаторная станция (Юго-запад)",
    "english": "Transformer Station (Southwest) 3",
    "category": "Коммунальные услуги и предприятия",
    "district": "Кампус",
    "address": "22 S Boundary Street",
    "square": "B-1"
  },
  {
    "name": "Почтовое отделение США",
    "english": "US Post Office",
    "category": "Коммунальные услуги и предприятия",
    "district": "Даунтаун",
    "address": "487 N Peabody Avenue",
    "square": "C-5"
  },
  {
    "name": "«Вестерн Юнион»",
    "english": "Western Union",
    "category": "Коммунальные услуги и предприятия",
    "district": "Нортсайд",
    "address": "298 W High Lane",
    "square": "C-3"
  }
];
