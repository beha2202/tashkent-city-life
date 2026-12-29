# Источники и лицензии

Записывать сюда всё чужое до того, как оно попало в игру.

| Что | Версия | Лицензия | Где используется |
|---|---|---|---|
| three.js | 0.188 | MIT | 3D-графика |
| Unbounded (шрифт, пакет @fontsource-variable/unbounded) | 6.0 | OFL-1.1 | Заголовки, вывески |
| Onest (шрифт, пакет @fontsource-variable/onest) | 6.0 | OFL-1.1 | Тексты |
| План района: дороги, контуры домов, зелень, стоянки, переходы, названия улиц (`src/world/mapdata.ts`) | выгрузка 26.12.2026 | ODbL 1.0, © участники OpenStreetMap | Карта города |
| Фактуры asphalt_04, square_pavers, plastered_wall_02, japanese_sycamore (Poly Haven, polyhaven.com), файлы в `src/assets/textures` | 1K, скачаны 26.12.2026 | CC0 | Асфальт, плитка, стены, кора |
| Газон Grass004, листья LeafSet024 и LeafSet019 (ambientCG, ambientcg.com), файлы grass.jpg и leaves.jpg в `src/assets/textures` | 1K, скачаны 27.12.2026, ветки собраны скриптом `tools/textures/leaves.ps1` | CC0 | Трава и листва деревьев |
| Грунт dirt_floor (Poly Haven, polyhaven.com), файл dirt.jpg | 1K, скачан 27.12.2026 | CC0 | Земля во дворах и на пустырях |
| Стены factory_brick, concrete_wall_007, granite_tile, painted_plaster_wall (Poly Haven, polyhaven.com), файл walls.jpg | 1K, скачаны 27.12.2026, собраны скриптом `tools/textures/walls.ps1` | CC0 | Кирпич, бетон, плитка и штукатурка на домах |
| Весь город: дороги, дома, зелень, вода, названия (`public/city`) | выгрузка Geofabrik 24.12.2026 | ODbL 1.0, © участники OpenStreetMap | Карта Ташкента |
| Аэропорт: контуры зданий, полос и стоянок (`src/world/airport.json`) | выгрузка OpenStreetMap, 28.12.2026 | ODbL 1.0, © участники OpenStreetMap | Аэропорт |
| Недостающие дома в `public/city`: контуры из набора Overture Maps Foundation, источник Microsoft ML Buildings | скачаны 27.12.2026 | ODbL 1.0, © Overture Maps Foundation, © Microsoft, © участники OpenStreetMap | 75 188 домов, которых не было на карте |
| Ещё 1 670 домов Юнусабада: Microsoft Global ML Building Footprints, выпуск 03.02.2026 (github.com/microsoft/GlobalMLBuildingFootprints) | скачаны 27.12.2026 | ODbL 1.0, © Microsoft | `public/city`, спорные контуры ужаты на 1,5 или 3 м |
| Люди: Quaternius, наборы Ultimate Modular Men и Women (quaternius.com, poly.pizza), движения Universal Animation Library 1 и 2 (opengameart.org), собраны в `public/folk` | скачаны 26.12.2026, перекрашены и упрощены | CC0 | Герой, прохожие, полиция |
| Бег и трусца: записи движений CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu), BVH от Bruce Hahne (cgspeed), файлы 35_17 и 16_45, собраны в `src/actors/run.json` | скачаны 28.12.2026, взяты только направления костей | свободно, в том числе для продажи; просят упомянуть: «The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217» | Герой, герои сюжета, прохожие |
| Khronos glTF "Car Concept", по модели CC0 автора Unity Fan (`public/cars/hero*.glb`) | скачана 26.12.2026, логотипы убраны, номер наш | CC BY 4.0, Khronos Group и авторы модели | Машина героя, временная |
| Shvan '92, LCT 3000 '07, автор Daniel Zhabotinsky (Sketchfab, через набор Objaverse) | скачаны 26.12.2026, упрощены, значки и номера убраны | CC BY 4.0 | van, truck в `public/cars` |
| «Generic passenger car pack», автор Comrade1280 (Sketchfab, через Objaverse) | скачан 26.12.2026, упрощён | CC BY 4.0 | sport, shoh |
| «Gourami - Luxury Saloon», автор Fishboe (Sketchfab, через Objaverse) | скачан 26.12.2026, упрощён, значки убраны | CC BY 4.0 | sulton |
| «Generic Electric sedan vector», автор Antonis_zks (Sketchfab, через Objaverse) | скачан 26.12.2026, упрощён | CC BY 4.0 | barq |
| Музыка на радио, Kevin MacLeod (incompetech.com): Voxel Revolution, Newer Wave, Laser Groove, Nowhere Land, Disco Medusae, Brain Dance, Funky Chunk, Miami Viceroy, RetroFuture Dirty, District Four, Got Funk, Desert City, Hidden Wonders, Mystery Bazaar, Ibn Al-Noor, Jalandhar, Old Road, Backbay Lounge, Bossa Antigua, George Street Shuffle, Late Night Radio, Chillin Hard, Disco con Tutti, Who Likes to Party, Overcast, Getting it Done, Realizer, Fantasia Fantasia, Voltaic, Cold Funk, Funkorama, C-Funk, Surf Shimmy, Your Call, Inspired, Motherlode, Vadodora Chill Mix, Finding the Balance, Quasi Motion, Desert of Lost Souls, Balzan Groove, Night in Venice, Cool Vibes, BossaBossa, Casa Bossa Nova, Long Stroll, Deuces, Hypnothis, Klockworx, Killing Time, Cloud Dancer, Dreamer, Porch Swing Days, Disco Lounge | скачаны 27 и 28.12.2026, сжаты и выровнены по громкости | CC BY 4.0, https://creativecommons.org/licenses/by/4.0/ | Все музыкальные станции, паузы в передачах и тихая музыка на карте, `public/radio` |
| Песни «Жизнь продолжается», «Чёрное море», «Пусть всё идёт как идёт!», «Мир для нас затих», «Черновик», «Звёздочка», «Со мной всё так», «Дождь», «Птица», «Одинокая луна», SHOR (Jamendo, копия и отметка лицензии: https://archive.org/details/jamendo-600778) | скачаны 27 и 28.12.2026, сжаты и выровнены по громкости | CC BY 3.0, https://creativecommons.org/licenses/by/3.0/ | Станция «Наш двор» и паузы в «Чоррахе», `public/radio` |
| Песни «Я так люблю тебя», «Звезда моя», «Солнца круг», «Свет», «Словно звёзды», «Струна моей души», «Нравишься», «Ближе», «Сумасшедший мир», Egor Budennyy (Jamendo, копия и отметка лицензии: https://archive.org/details/jamendo-178902) | скачаны 27 и 28.12.2026, сжаты и выровнены по громкости | CC BY 3.0, https://creativecommons.org/licenses/by/3.0/ | Станция «Наш двор» и паузы в «Чоррахе», `public/radio` |
| Песни «Время», «Лодочка», «До завтра», «Один», Володя Дальван (Jamendo, копия и отметка лицензии: https://archive.org/details/jamendo-174353) | скачаны 27 и 28.12.2026, сжаты и выровнены по громкости | CC BY 3.0, https://creativecommons.org/licenses/by/3.0/ | Станция «Наш двор» и паузы в «Чоррахе», `public/radio` |
| Песни «Ночь за окном», После 9 (Jamendo, копия и отметка лицензии: https://archive.org/details/jamendo-300583) | скачаны 27.12.2026, сжаты и выровнены по громкости | CC BY 3.0, https://creativecommons.org/licenses/by/3.0/ | Станция «Наш двор» и паузы в «Чоррахе», `public/radio` |
| Песни «Город моют дожди», Игорь Марфин (Jamendo, копия и отметка лицензии: https://archive.org/details/jamendo-258293) | скачаны 27.12.2026, сжаты и выровнены по громкости | CC BY 3.0, https://creativecommons.org/licenses/by/3.0/ | Станция «Наш двор» и паузы в «Чоррахе», `public/radio` |
| Песни «Хит», «Слово «Любовь»», «Грузчик-программист», «Группа» НСК (Jamendo, копия и отметка лицензии: https://archive.org/details/jamendo-514407) | скачаны 27 и 28.12.2026, сжаты и выровнены по громкости | CC BY 3.0, https://creativecommons.org/licenses/by/3.0/ | Станция «Наш двор» и паузы в «Чоррахе», `public/radio` |
| Песни «Мир», Рыбы (Jamendo, копия и отметка лицензии: https://archive.org/details/jamendo-234188) | скачаны 27.12.2026, сжаты и выровнены по громкости | CC BY 3.0, https://creativecommons.org/licenses/by/3.0/ | Станция «Наш двор» и паузы в «Чоррахе», `public/radio` |
| Uzbekistan Traditional Popular Music with Dutor #004, автор bassimat (https://freesound.org/people/bassimat/sounds/850286/), живая запись в юрточном лагере | скачана 27.12.2026, обрезана тишина в конце | CC0 1.0 | «Карвон», Tandir FM, `public/radio/uz-dutor.mp3` |
| Звуки машин с freesound.org: 141240 lovretta, 669622 TheLittleCrow, 478597 Kinoton, 273334 ulose2piranha, 379914 и 379915 Alex_hears_things, 831721 pnwheeler, 614627 johnnydekk, 438023 craigsmith; с OpenGameArt.org: Car engine start 01, Car_door_SFX | скачаны 27.12.2026, вырезаны ровные куски, склеены в петли | CC0 1.0 | Моторы, тормоза, двери, `public/sound/cars.wav` |
| Мотор на ходу с freesound.org: 865228 microman502 (легковая, холостые и обороты), 433584 jackthemurray (старт и разгон), 779214 YannSauvin (пикап, разные обороты) | скачаны 28.12.2026, вырезаны ровные куски | CC0 1.0 | `public/sound/motor.wav`, исходники в `tools/sound/raw` |
| Голоса ведущих и гостей радио, ElevenLabs (голоса из их библиотеки, тексты наши) | записаны 26 и 28.12.2026, модель eleven_v4, тариф Starter (платный) | Справка ElevenLabs: на платном тарифе коммерческая лицензия есть, кроме бета-функций. Перед выпуском проверить, не бета ли eleven_v4, и условия именно для игр | Передачи «Чорраха» и Tandir FM, исходники в `tools/radio/voice`, тексты в `tools/radio/radio.json` |
| Голоса сюжета, прохожих и самого Сардора, ElevenLabs (голоса из их библиотеки, тексты наши), русский и узбекский | записаны 27.12.2026, модель eleven_v4, тариф Creator (платный) | Справка ElevenLabs: на платном тарифе коммерческая лицензия есть, кроме бета-функций. Перед выпуском проверить условия для игр | `public/voice`, режет `tools/voice/cut.cjs`. Прежние голоса Silero (MIT) лежат в `.backup/2026-12-27-staryye-golosa` |
| Звуки города и героя, ElevenLabs, модель eleven_text_to_sound_v3 | сделаны 27.12.2026, тариф Creator (платный) | те же условия | `public/sound/fx`, 17 файлов, `tools/sound/loops.cjs` |
| Шрифт Sofia Sans Extra Condensed (Lettersoup) | пакет @fontsource-variable | OFL 1.1 | Главная страница и пауза |
| Картинки главной страницы, ElevenLabs, модель bytedance-seedream-5-pro, тексты наши | сделаны 28.12.2026, тариф Creator (платный) | условия ElevenLabs, перечитать перед выпуском | `src/assets/cover` |
| Мебель в доме героя, Poly Haven: sofa_03 (Fran Calvente), modern_arm_chair_01 (Vibrant Nordic), modern_coffee_table_01 (Amin), modern_wooden_cabinet (Patrik Pangerl), dining_table (Aron Łyczek), electric_stove (Kuutti Siitonen), wooden_bookshelf_worn (Ulan Cabanilla), wall_clock (PierreB3D), dining_chair_02, modern_ceiling_lamp_01, potted_plant_04, hanging_picture_frame_01, side_table_01, ceramic_vase_03 (James Ray Cock) | скачаны 28.12.2026, упрощены в Blender | CC0 | `public/home` |
| Фактуры дома героя, Poly Haven: beige_wall_001, white_plaster_02, brick_wall_003, clay_roof_tiles_02, patterned_paving, oak_veneer_01, black_walnut_veneer_01, laminate_floor_02, marble_01, wood_floor_deck, long_white_tiles | скачаны 28.12.2026, уменьшены | CC0 | `public/home` |
| Фигуры Сардора и 18 героев сюжета: тело, лица, кожа, волосы, одежда и обувь из MakeHuman (makehumancommunity.org). Авторы вещей: makehuman_system, culturalibre, RehmanPolanski, MargaretToigo, namuhekam | скачаны 28.12.2026, собраны `tools/heroes`, лица и ткани изменены, значки закрашены | CC0 (отметка у каждой вещи в наборах) | `public/heroes` |
| MPFB (MakeHuman для Blender) | дополнение, 28.12.2026 | GPL | Только для работы, в игру не входит. Модели, которые он делает, CC0 |
| Голоса заданий-занятий (плов, варрак, пенальти, куры, код, мотор, танец), ElevenLabs (голоса из их библиотеки, тексты наши), русский и узбекский | записаны 29.12.2026, модель eleven_v4, тариф Creator (платный) | условия ElevenLabs, перечитать перед выпуском | `public/voice`, `tools/voice/zanyatiya.cjs` |
| Голоса кассиров, продавцов и реплики Сардора про Лолу, ElevenLabs (голоса из их библиотеки, тексты наши), русский и узбекский | записаны 28.12.2026, тариф Creator (платный) | условия ElevenLabs, перечитать перед выпуском | `public/voice`, `tools/voice/kassa.cjs` |
| Blender | 5.2.6 | GPL | Только для работы, в игру не входит. Сами модели, сделанные в нём, наши |
| Vite | 8.4 | MIT | Только для разработки |
| TypeScript | 7.1 | Apache-2.0 | Только для разработки |

## Своё
Дома, вывески, мозаики, интерфейс и звуки созданы кодом этого проекта. Чужие музыка, люди, машины и часть фактур, все в таблице. Авторов CC BY игра называет сама: меню, кнопка «Авторы» (`src/i18n/credits.ts`). Добавил чужое сюда, добавь и туда.

## Названия и карта
- План района и названия улиц настоящие: © участники OpenStreetMap, лицензия ODbL (openstreetmap.org/copyright). Подпись есть в меню игры, убирать её нельзя. Файл `src/world/mapdata.ts` сделан из этих данных, поэтому он тоже под ODbL.
- Железная дорога, часть домов махалли, лотки базара и стройка придуманы нами.
- Яндекс Карты смотрели только глазами, чтобы понять, как выглядят здания. Картинок и данных оттуда в игре нет.
- Банки, кафе, такси, связь, клиника, базар и все вывески выдуманы.

Свои машины: sedan, gentra, nexia, nexia2, nexia3, matiz, lacetti, damas, suv, hatch, classic и barqx строит `src/world/carbuild.ts`. Чужих моделей, марок и значков в них нет.

- Версия для Windows работает на Electron (лицензия MIT) и Chromium; их лицензии лежат в папке игры: `LICENSE`, `LICENSES.chromium.html`.
