// «Долг» · Серия 1 — a 15-year-old, his father missing for three days, his little sister Айша. At night three men at the door: Шакал (a scar, a gold tooth), Бык and Немой.
// «Твой отец взял у нас десять миллионов». A paper with the father's signature, seven days, the father's mug on the floor. A note in his jacket: «Не верь Шакалу».
// In the morning: «Одна посылка — один миллион». Or the father's car service: honest, but slow. Fictional people, no real brands or places.
//@@CFG
const EP = { title: 'ДОЛГ · СЕРИЯ 1', next: 'Серия 2 — по вашему выбору' };
const BEATS = [['v1', 'hook', 7.6], ['v2', 'garage'], ['v3', 'kitchen'], ['v4', 'knock', 1.8], ['v5', 'door'], ['v6', 'shakal'], ['v7', 'paper', 2.9], ['v8', 'threat'], ['v9', 'mug', 3.0], ['v11', 'mute'], ['v12', 'slam', 2.6], ['v13', 'note'], ['v14', 'sms'], ['v15', 'service'], ['v10', 'choice']];
const CH = [['А', 'Честно: автосервис', '#ff4a4a'], ['Б', 'Грязно: посылка', '#4ad0ff']];
const RED = { v1: ['семь', 'десять', 'миллионов.'], v2: ['не', 'вернулся'], v3: ['врёшь'], v4: ['три', 'удара'], v5: ['шакал'], v6: ['десять', 'миллионов.'], v7: ['подпись'], v8: ['семь', 'дней,'], v9: ['разжимает'], v11: ['айша.'], v12: ['отсчёт'], v13: ['«не', 'верь', 'шакалу».'], v14: ['один', 'миллион.'], v15: ['честно'] };
//@@SCENES
