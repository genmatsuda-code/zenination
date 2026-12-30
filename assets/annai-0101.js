// 仕事のサイトの記事を、一日に一本だけ案内する(2027-01-01〜01-07)。日付は日本時間。7日の後は最後の一本を出し続ける。
// 数え方: 押すと GA4 に an_hon_0101 / an_kuni_0101 の名前で一件入る(「イベント」の表でそのまま読める)。
(function (root) {
  var L = [
    ['0101', 'hoshounin-tanomareta', '「形だけだから、名前を貸して」。友人に800万円の連帯保証を頼まれたら、その場で何と返しますか。', 'そのまま送れる断りの文と、保証の代わりに出来る二つの事。'],
    ['0102', 'fukugyou-ayashii', '最初の報酬500円が、本当に振り込まれた。それは、安全のしるしになりません。', '先にお金を払わせる副業の誘いを見破る九つの印と、払ってしまった日にする事。'],
    ['0103', 'shain-okane-awanai', 'レジのお金が4,860円足りない。店主の頭には、ある社員の名前が浮かんでいます。', '疑う前に、この数字を9で割ってみてください。三日で原因を確かめる順番です。'],
    ['0104', 'uriage-zou-rieki-gen', '売上は240万円増えたのに、利益は30万円減った。「原価が上がったので」は、この会社では不正解です。', 'お金がどこで消えたかを、紙と電卓で三つに割る問題です。'],
    ['0105', 'fukugyou-nedan-3tsu', '「1万円でできますか」。断ると仕事が消え、受けると夜が消えます。', '1万円で終わる形から三つ並べる返し方と、そのまま送れる返信の文。'],
    ['0106', 'baikyaku-hanashi-kita', '「御社を2億円で買いたいという会社があります」。知らない番号からの電話は、4分でした。', '同じ2億円でも、受け取る額は三通りに変わります。その日にしない三つと、電話で聞く五つ。'],
    ['0107', 'jimu-saiyou-gaichu', '月給26万円の事務を一人採ると、毎年435万円かかります。月60時間分だけ代行に頼むと、210万円。', 'ところが、頼みたい仕事が月135時間になると、二つは同じ額になります。AIに払ってよい上限も計算します。']
  ];
  function url(d, basho) {
    return 'https://work.gen-matsuda.co/work/yomimono/' + d[1] + '?utm_source=' + (basho === 'note' ? 'note' : 'zenination') + '&utm_medium=' + (basho === 'note' ? 'article' : 'site') + '&utm_campaign=annai01&utm_content=an_' + basho + '_' + d[0];
  }
  function erabu(now) { // 日本時間の「年月日」で選ぶ。1月1日より前は出さない
    var t = new Date(now + 9 * 3600e3).toISOString().slice(0, 10).replace(/-/g, '');
    if (t < '20270101') return null;
    for (var i = L.length - 1; i >= 0; i--) if ('2027' + L[i][0] <= t) return L[i];
  }
  if (typeof module === 'object' && module.exports) { module.exports = { L: L, url: url, erabu: erabu }; return; }
  var s = document.getElementById('annai'), d = erabu(Date.now()); if (!s || !d) return;
  var b = s.getAttribute('data-basho'), a = s.querySelector('a');
  s.querySelector('.an1').textContent = d[2]; s.querySelector('.an2').textContent = d[3];
  a.href = url(d, b);
  a.addEventListener('click', function () { try { root.gtag('event', 'an_' + b + '_' + d[0], { transport_type: 'beacon' }); } catch (e) {} });
  // 善意立国だけ、1月1日〜3日は下にもう一本(初売りの商品券)。上の一本はそのまま。
  var h = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
  if (b === 'kuni' && h >= '2027-01-01' && h <= '2027-01-03') {
    var w = s.querySelector('.wrap'), p1 = document.createElement('p'), p2 = document.createElement('p'), a2 = document.createElement('a');
    p1.className = 'an1'; p1.style.marginTop = '40px'; p2.className = 'an2';
    p1.textContent = '初売りで買った千円券が12枚。あと7回、毎回1,800円の買い物をするなら、今日は何枚出しますか。';
    p2.textContent = 'お釣りが出なくても、現金を足す日を2回つくれば使い切れます。';
    a2.textContent = '7回分の支払い例を見る';
    a2.href = 'https://work.gen-matsuda.co/work/yomimono/fukubukuro-nakami-kau?utm_source=zenination&utm_medium=site&utm_campaign=annai01&utm_content=an_kuni_ticket31#part5';
    a2.addEventListener('click', function () { try { root.gtag('event', 'an_kuni_ticket31', { transport_type: 'beacon' }); } catch (e) {} });
    w.appendChild(p1); w.appendChild(p2); w.appendChild(a2);
  }
  s.hidden = false;
})(this);
