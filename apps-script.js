/**
 * VIOLET — Google Apps Script backend for GitHub Pages
 *
 * ИНСТРУКЦИЯ:
 * 1. Открой таблицу: https://docs.google.com/spreadsheets/d/1EZcgFIZNXMJYyEEiy5tvGnT7LEyELoihaCiX75fSU78/edit
 * 2. Расширения → Apps Script
 * 3. Удали весь код по умолчанию и вставь этот файл целиком
 * 4. Сохрани (Ctrl+S)
 * 5. Развернуть → Новое развёртывание
 *    - Тип: Веб-приложение
 *    - Описание: VIOLET API
 *    - Выполнять от имени: Меня
 *    - У кого есть доступ: Все
 * 6. Нажми «Развернуть», разреши доступ, скопируй URL
 * 7. Вставь URL в index.html (переменная API_BASE) и закоммить
 *
 * Структура таблицы (создай 3 листа, если их нет):
 *   Votes:      A=voterId | B=timestamp | C=pollOption
 *   Subscribers: A=email   | B=timestamp
 *   Poll:       A=option  | B=count   (строки: coffee, matcha, lemonade, dessert)
 */

var SPREADSHEET_ID = '1EZcgFIZNXMJYyEEiy5tvGnT7LEyELoihaCiX75fSU78';

function doGet(e) {
  return handleRequest(e, null);
}

function doPost(e) {
  var body = {};
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {}
  return handleRequest(e, body);
}

function handleRequest(e, body) {
  var action = (body && body.action) || (e && e.parameter && e.parameter.action) || 'votes';
  var result = {};

  try {
    var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    ensureSheets_(ss);

    if (action === 'votes') {
      result = { count: getVoteCount_(ss) };
    } else if (action === 'vote') {
      var voterId = (body && body.voterId) || '';
      var pollOption = (body && body.pollOption) || '';
      result = { count: castVote_(ss, voterId, pollOption) };
    } else if (action === 'subscribe') {
      var email = (body && body.email) || '';
      subscribe_(ss, email);
      result = { ok: true };
    } else if (action === 'poll') {
      if (body && body.option) {
        result = castPoll_(ss, body.voterId || '', body.option);
      } else {
        result = getPoll_(ss);
      }
    } else {
      result = { error: 'unknown action' };
    }
  } catch (err) {
    result = { error: String(err) };
  }

  return ContentService
    .createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}

function ensureSheets_(ss) {
  var names = ['Votes', 'Subscribers', 'Poll'];
  names.forEach(function (name) {
    if (!ss.getSheetByName(name)) {
      var sh = ss.insertSheet(name);
      if (name === 'Votes') sh.appendRow(['voterId', 'timestamp', 'pollOption']);
      if (name === 'Subscribers') sh.appendRow(['email', 'timestamp']);
      if (name === 'Poll') {
        sh.appendRow(['option', 'count']);
        sh.appendRow(['coffee', 0]);
        sh.appendRow(['matcha', 0]);
        sh.appendRow(['lemonade', 0]);
        sh.appendRow(['dessert', 0]);
      }
    }
  });
  // если старый лист Sheet1 с данными — можно оставить
}

function getVoteCount_(ss) {
  var sh = ss.getSheetByName('Votes');
  var last = sh.getLastRow();
  if (last < 2) return 0;
  // уникальные voterId
  var vals = sh.getRange(2, 1, last - 1, 1).getValues();
  var set = {};
  vals.forEach(function (r) {
    if (r[0]) set[String(r[0])] = true;
  });
  return Object.keys(set).length;
}

function castVote_(ss, voterId, pollOption) {
  if (!voterId) throw new Error('no voterId');
  var sh = ss.getSheetByName('Votes');
  var last = sh.getLastRow();
  if (last >= 2) {
    var ids = sh.getRange(2, 1, last - 1, 1).getValues();
    for (var i = 0; i < ids.length; i++) {
      if (String(ids[i][0]) === String(voterId)) {
        return getVoteCount_(ss); // уже голосовал
      }
    }
  }
  sh.appendRow([voterId, new Date().toISOString(), pollOption || '']);
  return getVoteCount_(ss);
}

function subscribe_(ss, email) {
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('bad email');
  var sh = ss.getSheetByName('Subscribers');
  var last = sh.getLastRow();
  if (last >= 2) {
    var emails = sh.getRange(2, 1, last - 1, 1).getValues();
    for (var i = 0; i < emails.length; i++) {
      if (String(emails[i][0]).toLowerCase() === email.toLowerCase()) return;
    }
  }
  sh.appendRow([email, new Date().toISOString()]);
}

function getPoll_(ss) {
  var sh = ss.getSheetByName('Poll');
  var data = sh.getDataRange().getValues();
  var out = { coffee: 0, matcha: 0, lemonade: 0, dessert: 0, total: 0 };
  for (var i = 1; i < data.length; i++) {
    var opt = String(data[i][0]);
    var cnt = Number(data[i][1]) || 0;
    if (out.hasOwnProperty(opt)) {
      out[opt] = cnt;
      out.total += cnt;
    }
  }
  return out;
}

function castPoll_(ss, voterId, option) {
  var allowed = { coffee: 1, matcha: 1, lemonade: 1, dessert: 1 };
  if (!allowed[option]) throw new Error('bad option');

  // Простая защита от повторного голоса по voterId (храним в Votes или отдельном)
  // Для простоты увеличиваем счётчик; уникальность можно усилить отдельным листом
  var sh = ss.getSheetByName('Poll');
  var data = sh.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    if (String(data[i][0]) === option) {
      var newCnt = (Number(data[i][1]) || 0) + 1;
      sh.getRange(i + 1, 2).setValue(newCnt);
      break;
    }
  }
  return getPoll_(ss);
}
