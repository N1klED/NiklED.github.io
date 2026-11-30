// ============================================================
//  СПИСОК РАБОТ. Чтобы добавить проект, скопируй блок {...} в
//  список P ниже, поменяй поля и загрузи файл на GitHub.
//
//  t         название проекта
//  type      тип (например Travel или Reels / Shorts)
//  dur       длительность, например "8:55"
//  role      что делал
//  tools     программы
//  c         цвет клипа на таймлайне: "--c1" ... "--c5"
//  w         ширина клипа на таймлайне (число, чем больше, тем шире)
//  cat       "video" (вкладка Ролики) или "reel" (вкладка Reels)
//  Для ролика с YouTube:   url, urlLabel, redirect:true, thumb (картинка превью)
//  Для рилса-файла:        vert:true, video (имя mp4-файла рядом с сайтом)
//
//  PEN ниже содержит английские названия. Ключ - номер проекта в P
//  (первый проект = 0, второй = 1 и т.д.).
// ============================================================
const P=[
 {t:"Путешествие DOMИАН",type:"Travel",dur:"8:55",role:"Монтаж, цветокоррекция, саунд дизайн",tools:"Premiere Pro",c:"--c1",w:3.4,cat:"video",url:"https://youtu.be/MHL8bPb7u_Y",urlLabel:"Смотреть на YouTube ↗",redirect:true,thumb:"domian-thumb.jpg"},
 {t:"путь сниппет",type:"Reels / Shorts",dur:"0:29",role:"Монтаж, субтитры, переходы",tools:"Premiere Pro",c:"--c5",w:1.8,cat:"reel",vert:true,video:"reel.mp4"}
];
const PEN={0:{t:`DOMИАН Travel Film`,role:`Editing, color grading, sound design`,urlLabel:`Watch on YouTube ↗`},1:{t:`Path snippet`,role:`Editing, subtitles, transitions`}};
